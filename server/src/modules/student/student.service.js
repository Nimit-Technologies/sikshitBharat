import { prisma } from '../../prisma/client.js'
import { TERMS_VERSION } from '../../config/constants.js'
import { HttpError } from '../../middleware/error.js'
import { sendOtp, verifyOtp } from '../../integrations/msg91/index.js'
import { eligibilityService } from '../eligibility/eligibility.service.js'
import { authService } from '../auth/auth.service.js'

// Stored as +91XXXXXXXXXX; MSG91 wants 91XXXXXXXXXX.
const toStoredPhone = (mobile) => `+91${mobile}`
const toMsg91 = (mobile) => `91${mobile}`

function latestCheck(userId) {
  return prisma.eligibilityCheck.findFirst({ where: { userId }, orderBy: { createdAt: 'desc' } })
}

export const studentService = {
  async getMe(user) {
    const [eligibility, waitlist] = await Promise.all([
      latestCheck(user.id),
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

    const check = await prisma.$transaction(
      async (tx) => {
        await authService.assignRole(user.id, 'STUDENT', tx)
        // Keep the first acceptance time and version.
        await tx.user.updateMany({
          where: { id: user.id, termsAcceptedAt: null },
          data: { termsAcceptedAt: new Date(), termsVersion: TERMS_VERSION },
        })
        return tx.eligibilityCheck.create({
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
      },
      // Prisma's defaults (2 s to get a connection, 5 s to finish) are tight for a remote database.
      { maxWait: 10_000, timeout: 15_000 },
    )

    return { eligibility: check, institutesAvailable: result.institutesAvailable }
  },

  async sendPhoneOtp(user, mobile) {
    await assertPhoneFree(user, mobile)
    await sendOtp(toMsg91(mobile))
  },

  async verifyPhoneOtp(user, mobile, otp) {
    await assertPhoneFree(user, mobile)
    const ok = await verifyOtp(toMsg91(mobile), otp)
    if (!ok) throw new HttpError(400, 'Wrong or expired code')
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

    const check = await latestCheck(user.id)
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
