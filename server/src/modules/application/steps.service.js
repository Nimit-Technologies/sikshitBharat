import { CONSENT_VERSION } from '../../config/constants.js'
import { todayInIndia } from '../../lib/date.js'
import { toStoredPhone } from '../../lib/phone.js'
import { HttpError } from '../../middleware/error.js'
import { inTransaction } from '../../prisma/client.js'
import { instituteService } from '../institute/institute.service.js'
import { otpService } from '../otp/otp.service.js'
import { applicationRepository } from './application.repository.js'
import {
  getClass10Pct,
  getConsentBlocker,
  getConsentType,
  getEditBlocker,
  getStoryIssue,
  hasDocument,
  REVIEW_STEP,
  STEPS,
} from './application.rules.js'
import { applicationService } from './application.service.js'

const fail = (message) => {
  throw new HttpError(422, message)
}

async function getEditable(user, section) {
  const application = await applicationRepository.getCurrent(user.id)
  const blocker = getEditBlocker(application, section)
  if (blocker) throw new HttpError(409, blocker)
  return application
}

// What saving any step has in common. `write(tx, application)` stores the step's own data.
async function saveStep(user, section, write) {
  const application = await getEditable(user, section)
  await inTransaction(async (tx) => {
    const nextStep = Math.min(STEPS[section] + 1, REVIEW_STEP)
    await applicationRepository.update(tx, application, {
      currentStep: Math.max(application.currentStep, nextStep),
    })
    await write(tx, application)
  })
  return applicationService.get(user)
}

const upsertAddress = (address) => ({ upsert: { create: address, update: address } })

export const stepsService = {
  async sendGuardianOtp(user, { mobile }) {
    await getEditable(user, 'consent')
    await otpService.send(mobile)
  },

  async saveConsent(user, { dob, guardian, photoConsent, ...input }) {
    await getEditable(user, 'consent')

    const guardianPhone = toStoredPhone(guardian.mobile)
    const type = getConsentType({ dob, guardianPhone, studentPhone: user.phone }, todayInIndia())
    const blocker = getConsentBlocker(type, { guardian, ...input })
    if (blocker) fail(blocker)
    if (type !== 'SELF') await otpService.verify(guardian.mobile, input.otp)

    const now = new Date()
    const isShared = type === 'GUARDIAN_SHARED_PHONE'
    const consent = {
      type,
      method: { SELF: null, GUARDIAN: 'OTP', GUARDIAN_SHARED_PHONE: 'SHARED_PHONE_DECLARATION' }[type],
      otpMobile: type === 'SELF' ? null : guardianPhone,
      otpVerifiedAt: type === 'SELF' ? null : now,
      guardianTypedName: isShared ? input.typedName : null,
      declarationAcceptedAt: isShared ? now : null,
      acceptedAt: now,
      photoConsent,
      textVersion: CONSENT_VERSION,
      // New consent has to be confirmed again.
      verifierConfirmedAt: null,
    }
    const guardianData = { ...guardian, mobile: guardianPhone }

    return saveStep(user, 'consent', async (tx, { id, studentId }) => {
      await tx.studentProfile.update({ where: { id: studentId }, data: { dob } })
      await tx.guardian.upsert({
        where: { studentId },
        create: { studentId, ...guardianData },
        update: guardianData,
      })
      await tx.consent.upsert({
        where: { applicationId: id },
        create: { applicationId: id, ...consent },
        update: consent,
      })
    })
  },

  saveAbout(user, { address, guardian, alternateMobile, ...profile }) {
    return saveStep(user, 'about', async (tx, { studentId, student, eligibilityCheck }) => {
      const alternatePhone = alternateMobile && toStoredPhone(alternateMobile)
      if (alternatePhone && [user.phone, student.guardian.mobile].includes(alternatePhone)) {
        fail('The alternate mobile is already used by you or your guardian')
      }
      await tx.studentProfile.update({
        where: { id: studentId },
        data: {
          ...profile,
          alternateMobile: alternatePhone,
          address: upsertAddress({ ...address, state: eligibilityCheck.state }),
          guardian: { update: guardian },
        },
      })
    })
  },

  saveSchool(user, { class10, class12, address, ...school }) {
    return saveStep(user, 'school', async (tx, { id, studentType }) => {
      const isDropper = studentType === 'DROPPER'
      if (isDropper && !class12) fail('Fill in your Class 12 result')
      const class10Pct = getClass10Pct(class10)
      if (class10Pct === null) fail('Enter your Class 10 percentage')

      const data = {
        ...school,
        class10Source: 'TYPED',
        class10Board: class10.board,
        class10RollNo: class10.rollNo,
        class10Pct,
        class10Cgpa: class10.cgpa,
        class10PassedOn: class10.passedOn,
        class12Board: isDropper ? class12.board : null,
        class12RollNo: isDropper ? class12.rollNo : null,
        class12Pct: isDropper ? class12.pct : null,
        class12PassedOn: isDropper ? class12.passedOn : null,
      }
      // Schools give no street address, only the place.
      const schoolAddress = { line1: school.schoolName, pin: '', ...address }
      await tx.education.upsert({
        where: { applicationId: id },
        create: { ...data, application: { connect: { id } }, schoolAddress: { create: schoolAddress } },
        update: { ...data, schoolAddress: upsertAddress(schoolAddress) },
      })
    })
  },

  // The course fee comes from the batch, never from the student.
  saveCourseFee(user, { batchId, cuetSubjects, costs, deductions }) {
    return saveStep(user, 'courseFee', async (tx, application) => {
      const { id: applicationId, targetExam, eligibilityCheck } = application
      const batch = await instituteService.getBatch(batchId, eligibilityCheck.state, tx)
      if (batch.course.exam !== targetExam) fail(`This course is not for ${targetExam}`)
      if (targetExam === 'CUET' && !cuetSubjects.length) fail('Choose your CUET subjects')
      if (!costs.every((cost) => hasDocument(application, cost.proofDocumentId, 'FEE_PROOF'))) {
        fail('Upload a proof for each cost')
      }

      const courseFee = batch.fee > 0 ? [{ component: 'COURSE_FEE', amount: batch.fee }] : []
      await tx.application.update({
        where: { id: applicationId },
        data: { batchId, cuetSubjects: targetExam === 'CUET' ? cuetSubjects : [] },
      })
      await tx.feeComponent.deleteMany({ where: { applicationId } })
      await tx.feeComponent.createMany({
        data: [
          ...[...courseFee, ...costs].map((cost) => ({ applicationId, kind: 'COST', ...cost })),
          ...deductions.map((deduction) => ({ applicationId, kind: 'DEDUCTION', ...deduction })),
        ],
      })
      // Choosing an approved institute replaces an earlier request.
      await tx.instituteRequest.deleteMany({ where: { applicationId, status: 'PENDING' } })
    })
  },

  // For an institute that is not listed. The application cannot be submitted until it is approved
  // and the student has chosen one of its batches.
  requestInstitute(user, request) {
    return saveStep(user, 'courseFee', async (tx, application) => {
      if (!hasDocument(application, request.proofDocumentId, 'INSTITUTE_FEE_RECEIPT')) {
        fail('Upload the fee receipt or brochure')
      }
      const { id: applicationId, targetExam } = application
      await tx.instituteRequest.deleteMany({ where: { applicationId, status: 'PENDING' } })
      await tx.instituteRequest.create({
        data: { ...request, applicationId, exam: targetExam },
      })
      await tx.application.update({ where: { id: applicationId }, data: { batchId: null } })
      await tx.feeComponent.deleteMany({ where: { applicationId, component: 'COURSE_FEE' } })
    })
  },

  saveStory(user, { story }) {
    return saveStep(user, 'story', async (tx, { studentId, student }) => {
      const issue = getStoryIssue(story, student)
      if (issue) fail(issue)
      // A changed story is reviewed again.
      await tx.studentProfile.update({ where: { id: studentId }, data: { story, storyStatus: 'PENDING' } })
    })
  },
}
