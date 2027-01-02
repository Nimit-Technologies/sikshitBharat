// DUMMY DATA: what GET /students/:studentId/fee-need is expected to return.
// Used by services/studentApi.js until the server has the endpoint.
import { dummyStudents } from './dummyStudents'
import { getDummyExamCourse } from './dummyExamCourse'

const FULLY_FUNDED = ['Fully funded', 'Enrolled', 'Active', 'Completed']

// Returns the response for one student, or null if there is no such student.
export function getDummyFeeNeed(studentId) {
  const i = dummyStudents.findIndex((s) => s.id === studentId)
  if (i === -1) return null
  const student = dummyStudents[i]
  const { courseFee } = getDummyExamCourse(studentId)

  const components = [
    { label: 'Course fee', amount: courseFee },
    { label: 'Books', amount: 6000 + (i % 4) * 1000 },
    { label: 'Test series', amount: 4000 + (i % 3) * 1500 },
    { label: 'Other', amount: i % 2 ? 2000 : 0 },
  ]
  const deductions = [
    { label: 'Discount', amount: (i % 4) * 5000 },
    { label: 'Other scholarship', amount: i % 3 === 0 ? 10000 : 0 },
    { label: 'Family contribution', amount: 5000 },
  ]

  const sum = (rows) => rows.reduce((total, r) => total + r.amount, 0)
  const total = sum(components) - sum(deductions)
  // The admin sets the verified need; early applications do not have it yet.
  const verified = !['Applied', 'Under verification'].includes(student.status)
  const verifiedNeed = verified ? total : null

  let fundedSoFar = 0
  if (verified && FULLY_FUNDED.includes(student.status)) fundedSoFar = total
  else if (verified && student.status === 'Partly funded') fundedSoFar = Math.round(total * 0.4)

  return {
    supportingProof: { fileName: 'fee-letter.pdf', url: null },
    components,
    deductions,
    verifiedNeed,
    fundedSoFar,
    remaining: verifiedNeed == null ? null : verifiedNeed - fundedSoFar,
  }
}
