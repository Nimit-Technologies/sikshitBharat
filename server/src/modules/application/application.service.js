import { DRAFT_DAYS } from '../../config/constants.js'
import { todayInIndia } from '../../lib/date.js'
import { HttpError } from '../../middleware/error.js'
import { inTransaction } from '../../prisma/client.js'
import { evaluateEligibility } from '../eligibility/eligibility.rules.js'
import { eligibilityService } from '../eligibility/eligibility.service.js'
import { instituteService } from '../institute/institute.service.js'
import { applicationRepository } from './application.repository.js'
import {
  fromEligibilityCheck,
  getAcademicYear,
  getCompletedSteps,
  getOpenInfoRequests,
  getRequestedNeed,
  getSubmissionIssues,
} from './application.rules.js'

const ENDED = ['EXPIRED', 'REJECTED', 'COMPLETED', 'DROPPED']
const EDITABLE = ['DRAFT', 'INFO_REQUESTED']
// After submitting, and before the first fee is paid.
const SWITCHABLE = ['SUBMITTED', 'INFO_REQUESTED', 'APPROVED', 'LISTED', 'FUNDED']

const draftExpiry = () => new Date(Date.now() + DRAFT_DAYS * 24 * 60 * 60 * 1000)

async function findIssues(application) {
  const rules = await eligibilityService.getRules(application.targetExam, application.createdAt)
  return { rules, issues: getSubmissionIssues(application, rules, todayInIndia()) }
}

async function assertComplete(application) {
  const { issues } = await findIssues(application)
  if (issues.length) throw new HttpError(422, 'The application is not complete', { issues })
}

export const applicationService = {
  async get(user) {
    const application = await applicationRepository.getCurrent(user.id)
    return {
      ...application,
      completedSteps: getCompletedSteps(application),
      requestedNeed: getRequestedNeed(application),
      // `rules` are the limits the forms show, such as the oldest accepted income proof.
      ...(EDITABLE.includes(application.status)
        ? await findIssues(application)
        : { rules: null, issues: [] }),
    }
  },

  // Opens a draft, or returns the one that is already open.
  async start(user) {
    if (!user.phoneVerifiedAt) throw new HttpError(409, 'Verify your mobile number first')
    const check = await eligibilityService.findLatest(user.id)
    if (!check?.eligible) throw new HttpError(409, 'Complete the eligibility check first')

    const existing = await applicationRepository.findCurrent(user.id)
    if (existing?.status === 'DRAFT') return this.get(user)
    if (existing && !ENDED.includes(existing.status)) {
      throw new HttpError(409, 'You already have an application')
    }

    const academicYear = getAcademicYear()
    const isSameYear = existing?.academicYear === academicYear
    if (isSameYear && existing.status !== 'EXPIRED') {
      throw new HttpError(409, 'You can apply again next academic year')
    }

    const draft = { ...fromEligibilityCheck(check), draftExpiresAt: draftExpiry(), currentStep: 1 }
    await inTransaction(async (tx) => {
      if (isSameYear) {
        // One application per year, so an expired one is used again, with fresh consent.
        await applicationRepository.changeStatus(tx, existing, 'DRAFT', draft, {
          changedById: user.id,
          reason: 'New draft',
        })
        await tx.consent.deleteMany({ where: { applicationId: existing.id } })
        return
      }
      const student = await tx.studentProfile.upsert({
        where: { userId: user.id },
        create: { userId: user.id },
        update: {},
      })
      const [{ number }] = await tx.$queryRaw`SELECT nextval('application_no_seq') AS "number"`
      await tx.application.create({
        data: {
          ...draft,
          studentId: student.id,
          academicYear,
          applicationNo: `SB-${academicYear.slice(0, 4)}-${String(number).padStart(5, '0')}`,
          statusHistory: { create: { toStatus: 'DRAFT', changedById: user.id } },
        },
      })
    })
    return this.get(user)
  },

  // New eligibility answers also apply to an open draft. A submitted application keeps its own.
  syncDraft(tx, userId, check) {
    return tx.application.updateMany({
      where: { student: { userId }, status: 'DRAFT' },
      data: { ...fromEligibilityCheck(check), version: { increment: 1 } },
    })
  },

  async submit(user) {
    const application = await applicationRepository.getCurrent(user.id)
    if (application.status !== 'DRAFT') throw new HttpError(409, 'Only a draft can be submitted')
    await assertComplete(application)

    const now = new Date()
    await inTransaction((tx) =>
      applicationRepository.changeStatus(
        tx,
        application,
        'SUBMITTED',
        { submittedAt: now, truthDeclaredAt: now, draftExpiresAt: null },
        { changedById: user.id },
      ),
    )
    return this.get(user)
  },

  // Answers the verifier and sends the application back to them.
  async replyToInfoRequest(user, { reply }) {
    const application = await applicationRepository.getCurrent(user.id)
    const open = getOpenInfoRequests(application)
    if (application.status !== 'INFO_REQUESTED' || !open.length) {
      throw new HttpError(409, 'No information is requested')
    }
    await assertComplete(application)

    await inTransaction(async (tx) => {
      await applicationRepository.changeStatus(tx, application, 'SUBMITTED', {}, { changedById: user.id })
      await tx.infoRequest.updateMany({
        where: { id: { in: open.map(({ id }) => id) } },
        data: { reply, repliedAt: new Date() },
      })
    })
    return this.get(user)
  },

  async requestExamSwitch(user, { batchId, reason }) {
    const application = await applicationRepository.getCurrent(user.id)
    if (!SWITCHABLE.includes(application.status)) {
      throw new HttpError(409, 'The exam can’t be changed at this stage')
    }

    const { eligibilityCheck, education } = application
    const batch = await instituteService.getBatch(batchId, eligibilityCheck.state)
    const toExam = batch.course.exam
    if (toExam === application.targetExam) throw new HttpError(422, 'Choose a different exam')

    const rules = await eligibilityService.getRules(toExam, application.createdAt)
    const { eligible, failedRules } = evaluateEligibility(
      { ...eligibilityCheck, targetExam: toExam, class10Pct: Number(education.class10Pct) },
      rules,
      application.createdAt,
    )
    if (!eligible) throw new HttpError(422, 'Not eligible for this exam', { failedRules })

    await inTransaction(async (tx) => {
      await applicationRepository.lock(tx, application)
      const where = { applicationId: application.id }
      if (await tx.examSwitchRequest.count({ where: { ...where, status: { not: 'REJECTED' } } })) {
        throw new HttpError(409, 'You can change the exam only once a year')
      }
      if (await tx.payout.count({ where: { ...where, status: { not: 'FAILED' } } })) {
        throw new HttpError(409, 'A fee has already been paid to your institute')
      }
      await tx.examSwitchRequest.create({
        data: { ...where, toBatchId: batch.id, fromExam: application.targetExam, toExam, reason },
      })
    })
    return this.get(user)
  },
}
