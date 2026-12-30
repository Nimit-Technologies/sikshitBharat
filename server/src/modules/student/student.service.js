import { inTransaction, prisma } from '../../prisma/client.js'
import { TERMS_VERSION } from '../../config/constants.js'
import { HttpError } from '../../middleware/error.js'
import { toStoredPhone } from '../../lib/phone.js'
import { applicationService } from '../application/application.service.js'
import { otpService } from '../otp/otp.service.js'
import { eligibilityService } from '../eligibility/eligibility.service.js'
import { authService } from '../auth/auth.service.js'

export const studentService = {
  async getMe(user) {
    const [eligibility, waitlist] = await Promise.all([
      eligibilityService.findLatest(user.id),
      prisma.instituteWaitlist.findMany({ where: { userId: user.id }, orderBy: { createdAt: 'desc' } }),
    ])
    return {
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role,
        phone: user.phone,
        phoneVerified: Boolean(user.phoneVerifiedAt),
        termsAccepted: Boolean(user.termsAcceptedAt),
      },
      eligibility,
      waitlist,
    }
  },

  // Saves the eligibility answers after sign-up and makes the user a student.
  // The check is re-run on the server; ineligible answers are not saved.
  async saveEligibility(user, { termsAccepted: _terms, ...answers }) {
    // Fail fast on the role before running the check; assignRole below is the real guard.
    if (user.role && user.role !== 'STUDENT') {
      await authService.assignRole(user.id, 'STUDENT')
    }

    const result = await eligibilityService.check(answers)
    if (!result.eligible) {
      throw new HttpError(422, 'Not eligible', { failedRules: result.failedRules })
    }

    const check = await inTransaction(async (tx) => {
      await authService.assignRole(user.id, 'STUDENT', tx)
      // Keep the first acceptance time and version.
      await tx.user.updateMany({
        where: { id: user.id, termsAcceptedAt: null },
        data: { termsAcceptedAt: new Date(), termsVersion: TERMS_VERSION },
      })
      const saved = await tx.eligibilityCheck.create({
        data: {
          userId: user.id,
          studentType: answers.studentType,
          class12PassingYear: answers.class12PassingYear ?? null,
          targetExam: answers.targetExam,
          class10Pct: answers.class10Pct,
          // DigiLocker is not wired up yet, so every value is typed by the student.
          class10Source: 'TYPED',
          incomeBand: answers.incomeBand,
          state: answers.state,
          institutesAvailable: result.institutesAvailable,
          eligible: true,
          failedRules: [],
        },
      })
      await applicationService.syncDraft(tx, user.id, saved)
      return saved
    })

    return { eligibility: check, institutesAvailable: result.institutesAvailable }
  },

  async sendPhoneOtp(user, mobile) {
    await assertPhoneFree(user, mobile)
    await otpService.send(mobile)
  },

  async verifyPhoneOtp(user, mobile, otp) {
    await assertPhoneFree(user, mobile)
    await otpService.verify(mobile, otp)
    try {
      await prisma.user.update({
        where: { id: user.id },
        data: { phone: toStoredPhone(mobile), phoneVerifiedAt: new Date() },
      })
    } catch (err) {
      // Another account verified the same number between the check and the update.
      if (err.code === 'P2002')
        throw new HttpError(409, 'This mobile number is already used by another account')
      throw err
    }
  },

  // "Tell me when an institute is added", for the exam and state of the latest check.
  async joinWaitlist(user) {
    if (!user.phoneVerifiedAt) throw new HttpError(409, 'Verify your mobile number first')

    const check = await eligibilityService.findLatest(user.id)
    if (!check?.eligible) throw new HttpError(409, 'Complete the eligibility check first')

    const available = await eligibilityService.countInstitutes(check.targetExam, check.state)
    if (available > 0) {
      throw new HttpError(409, 'An approved institute is now available. Start your application instead.', {
        institutesAvailable: available,
      })
    }

    return prisma.instituteWaitlist.upsert({
      where: { userId_exam_state: { userId: user.id, exam: check.targetExam, state: check.state } },
      create: { userId: user.id, eligibilityCheckId: check.id, exam: check.targetExam, state: check.state },
      update: {},
    })
  },
}

async function assertPhoneFree(user, mobile) {
  const owner = await prisma.user.findUnique({
    where: { phone: toStoredPhone(mobile) },
    select: { id: true },
  })
  if (owner && owner.id !== user.id) {
    throw new HttpError(409, 'This mobile number is already used by another account')
  }
}
