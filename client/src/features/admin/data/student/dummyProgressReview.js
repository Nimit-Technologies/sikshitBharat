// DUMMY DATA: what GET /progress-review is expected to return.
// Used by services/progressReviewApi.js until the server has the endpoint.
// Built from dummyProgress, so the Progress tab and the details page show the same numbers.
import { dummyStudents, getStudentFullName } from './dummyStudents'
import { getDummyProgress } from './dummyProgress'

export const PROGRESS_STATUSES = ['Active', 'At risk', 'Dropped']

export function getDummyProgressReview() {
  const monthlyUpdates = []
  const missingUpdates = []
  const finalOutcomes = []

  const withProgress = dummyStudents
    .map((s) => ({ s, progress: getDummyProgress(s.id) }))
    .filter(({ progress }) => progress.status)
  const allMonths = [...new Set(withProgress.flatMap(({ progress }) => progress.entries.map((e) => e.month)))]

  for (const { s, progress } of withProgress) {
    const student = { id: s.id, name: getStudentFullName(s), applicationId: s.applicationId, exam: s.exam }

    for (const e of progress.entries) {
      monthlyUpdates.push({
        id: e.id,
        student,
        month: e.month,
        attendancePercent: e.attendancePercent,
        averageScorePercent: e.averageScorePercent,
        status: progress.status,
      })
    }

    // Students still in coaching (not completed or dropped) who have no entry for a month.
    const stillInCoaching = s.status === 'Enrolled' || s.status === 'Active'
    if (stillInCoaching) {
      const sent = new Set(progress.entries.map((e) => e.month))
      for (const month of allMonths.filter((m) => !sent.has(m))) {
        missingUpdates.push({ id: `${s.id}_${month}`, student, month, status: progress.status })
      }
    }

    if (progress.finalOutcome) {
      finalOutcomes.push({
        id: s.id,
        student,
        examAttempted: progress.finalOutcome.examAttempted,
        qualified: progress.finalOutcome.qualified,
      })
    }
  }

  // Newest month first.
  monthlyUpdates.sort((a, b) => b.month.localeCompare(a.month))
  missingUpdates.sort((a, b) => b.month.localeCompare(a.month))

  return { monthlyUpdates, missingUpdates, finalOutcomes }
}
