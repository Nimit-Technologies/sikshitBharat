// DUMMY DATA: what GET /students/:studentId/progress is expected to return.
// Used by services/studentApi.js until the server has the endpoint.
import { dummyStudents } from './dummyStudents'

const SUBJECTS = {
  JEE: ['Phy', 'Chem', 'Maths'],
  NEET: ['Phy', 'Chem', 'Bio'],
  CUET: ['Eng', 'GT', 'Domain'],
}
const MONTHS = ['2026-09', '2026-10', '2026-11', '2026-12']

// Which months a student has entries for. Completed students finished in November,
// dropped students stopped after November, and some students in coaching have not
// sent this month's (December) entry yet, so they show under "Missing updates".
function monthsFor(status, i) {
  if (status === 'Completed') return MONTHS.slice(0, 3)
  if (status === 'Dropped') return MONTHS.slice(1, 3)
  if (status === 'Enrolled' || status === 'Active') return i % 2 === 0 ? MONTHS.slice(0, 3) : MONTHS
  return []
}
const REMARKS = [
  'Consistent effort, keep it up.',
  'Needs to revise organic chemistry.',
  'Missed two tests; spoke to student.',
]
const COMMENTS = ['Will focus on weak chapters.', 'Was unwell for a week.', '']

// Students who have started coaching have monthly entries.
const IN_COACHING = ['Enrolled', 'Active', 'Completed', 'Dropped']

// Returns the response for one student, or null if there is no such student.
export function getDummyProgress(studentId) {
  const i = dummyStudents.findIndex((s) => s.id === studentId)
  if (i === -1) return null
  const s = dummyStudents[i]
  const subjects = SUBJECTS[s.exam] ?? SUBJECTS.JEE
  const months = monthsFor(s.status, i)

  const entries = months.map((month, n) => {
    const base = 55 + ((i * 7 + n * 5) % 35)
    return {
      id: `${studentId}_${month}`,
      month,
      attendancePercent: 70 + ((i + n * 3) % 28),
      testsTaken: 2 + ((i + n) % 3),
      averageScorePercent: base,
      rankPercentile: `${85 + ((i + n) % 14)} percentile`,
      subjectScores: subjects.map((subject, k) => ({ subject, score: Math.min(100, base + k * 4 - 4) })),
      mentorRemark: REMARKS[(i + n) % REMARKS.length],
      studentComment: COMMENTS[(i + n) % COMMENTS.length],
      flagged: (i + n) % 5 === 3,
    }
  })

  let status = null
  if (IN_COACHING.includes(s.status)) {
    status = s.status === 'Dropped' ? 'Dropped' : i % 4 === 1 ? 'At risk' : 'Active'
  }

  return {
    status,
    // Filled after the exam, for students who completed coaching.
    finalOutcome:
      s.status === 'Completed'
        ? i % 2
          ? { examAttempted: true, scoreRank: 'AIR 1,42,300', qualified: false, collegeAdmitted: '' }
          : { examAttempted: true, scoreRank: 'AIR 18,420', qualified: true, collegeAdmitted: 'NIT Patna' }
        : null,
    entries,
  }
}
