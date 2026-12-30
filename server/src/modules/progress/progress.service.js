import { todayInIndia } from '../../lib/date.js'
import { HttpError } from '../../middleware/error.js'
import { inTransaction, prisma } from '../../prisma/client.js'
import { applicationRepository } from '../application/application.repository.js'
import { hasDocument } from '../application/application.rules.js'
import {
  getDueDate,
  getScoresIssue,
  getStatus,
  getSubjects,
  getUpdateBlocker,
  isLate,
} from './progress.rules.js'

const present = (entry) => ({ ...entry, dueDate: getDueDate(entry.month), isLate: isLate(entry) })

async function getEnrolled(user) {
  const application = await applicationRepository.getCurrent(user.id)
  if (application.status !== 'ENROLLED') throw new HttpError(409, 'This opens after you are enrolled')
  return application
}

function assertDocument(application, id, type) {
  if (id && !hasDocument(application, id, type)) throw new HttpError(422, 'Upload the document first')
}

export const progressService = {
  async get(user) {
    const application = await applicationRepository.getCurrent(user.id)
    const where = { applicationId: application.id }
    const [entries, outcome] = await Promise.all([
      prisma.progressEntry.findMany({ where, orderBy: { month: 'desc' } }),
      prisma.finalOutcome.findUnique({ where }),
    ])
    return { subjects: getSubjects(application), entries: entries.map(present), outcome }
  },

  async saveMonth(user, month, { submit, ...update }) {
    const application = await getEnrolled(user)
    assertDocument(application, update.reportDocumentId, 'PROGRESS_REPORT')
    const issue = getScoresIssue(update.subjectScores, getSubjects(application), submit)
    if (issue) throw new HttpError(422, issue)

    const key = { applicationId: application.id, month }
    const entry = await inTransaction(async (tx) => {
      await applicationRepository.lock(tx, application)
      const where = { applicationId_month: key }
      const saved = await tx.progressEntry.findUnique({ where })
      const blocker = getUpdateBlocker(
        { month, batch: application.batch, entry: saved, isSubmitting: submit },
        todayInIndia(),
      )
      if (blocker) throw new HttpError(409, blocker)

      const data = {
        ...update,
        status: getStatus(update.attendancePct),
        // A correction keeps the time of the first submission.
        submittedAt: submit ? (saved?.submittedAt ?? new Date()) : null,
      }
      return tx.progressEntry.upsert({ where, create: { ...key, ...data }, update: data })
    })
    return present(entry)
  },

  // The exam result. Entered once, after the course; it completes the application.
  async saveOutcome(user, outcome) {
    const application = await getEnrolled(user)
    if (application.batch.endDate > todayInIndia()) throw new HttpError(409, 'Your course is not over yet')
    assertDocument(application, outcome.scorecardDocumentId, 'SCORECARD')

    return inTransaction(async (tx) => {
      await applicationRepository.changeStatus(tx, application, 'COMPLETED', {}, { changedById: user.id })
      return tx.finalOutcome.create({ data: { ...outcome, applicationId: application.id } })
    })
  },
}
