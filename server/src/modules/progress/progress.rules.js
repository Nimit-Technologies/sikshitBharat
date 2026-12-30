import { EXAM_SUBJECTS, MIN_ATTENDANCE_PCT } from '../../config/constants.js'
import { startOfMonth, todayInIndia } from '../../lib/date.js'

const DUE_DAY = 7

// The update for a month is due on the 7th of the next one.
export const getDueDate = (month) =>
  new Date(Date.UTC(month.getUTCFullYear(), month.getUTCMonth() + 1, DUE_DAY))

export const getSubjects = ({ targetExam, cuetSubjects }) => EXAM_SUBJECTS[targetExam] ?? cuetSubjects ?? []

export const getStatus = (attendancePct) =>
  attendancePct !== null && attendancePct < MIN_ATTENDANCE_PCT ? 'AT_RISK' : 'ACTIVE'

export const isLate = ({ month, submittedAt }) =>
  Boolean(submittedAt) && todayInIndia(submittedAt) > getDueDate(month)

// Why the update of this month cannot be saved, or null.
//   entry: the saved update of the month, if any
export function getUpdateBlocker({ month, batch, entry, isSubmitting }, today) {
  if (month > today) return 'This month has not started yet'
  if (month < startOfMonth(batch.startDate) || month > batch.endDate)
    return 'Your course does not run in this month'
  if (!entry?.submittedAt) return null
  if (today > getDueDate(month)) return 'This update can no longer be changed'
  return isSubmitting ? null : 'This update was already submitted'
}

// Why the subject scores do not fit the exam, or null. A draft may leave subjects out.
export function getScoresIssue(scores, subjects, isSubmitting) {
  const unknown = Object.keys(scores).find((subject) => !subjects.includes(subject))
  if (unknown) return `${unknown} is not one of your subjects`
  const missing = isSubmitting && subjects.find((subject) => scores[subject] === undefined)
  return missing ? `Enter your score in ${missing}` : null
}
