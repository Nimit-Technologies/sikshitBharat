// DUMMY DATA: what GET /students/:studentId/history is expected to return.
// Used by services/studentApi.js until the server has the endpoint.
import { STUDENT_STATUSES, dummyStudents } from './dummyStudents'

const ADMINS = ['Neha Kapoor', 'Arjun Mehta']
const VERIFIERS = ['Suman Rao', 'Vivek Tiwari']
// Changes made by a verifier; the rest are made by an admin.
const VERIFIER_STEPS = ['Verified']
// Status a dropped student had when they dropped out.
const DROP_STAGES = ['Active', 'Enrolled', 'Fully funded']

export function getDropStage(studentIndex) {
  return DROP_STAGES[studentIndex % DROP_STAGES.length]
}

// Returns { changes: [...] } (oldest first) for one student, or null if there is no such student.
export function getDummyHistory(studentId) {
  const i = dummyStudents.findIndex((s) => s.id === studentId)
  if (i === -1) return null
  const student = dummyStudents[i]

  // Path from Applied to the current status. Dropped students drop out after their drop stage.
  const path =
    student.status === 'Dropped'
      ? [...STUDENT_STATUSES.slice(0, STUDENT_STATUSES.indexOf(getDropStage(i)) + 1), 'Dropped']
      : STUDENT_STATUSES.slice(0, STUDENT_STATUSES.indexOf(student.status) + 1)

  const changes = path.slice(1).map((to, n) => {
    const byVerifier = VERIFIER_STEPS.includes(to)
    const day = String(n * 3 + 1 + (i % 3)).padStart(2, '0')
    return {
      id: `${studentId}_change_${n + 1}`,
      from: path[n],
      to,
      by: byVerifier
        ? { name: VERIFIERS[i % VERIFIERS.length], role: 'Verifier' }
        : { name: ADMINS[(i + n) % ADMINS.length], role: 'Admin' },
      at: `2026-${n < 9 ? '11' : '12'}-${day}T${String(10 + (n % 8)).padStart(2, '0')}:${n % 2 ? '45' : '15'}:00`,
    }
  })

  return { changes }
}
