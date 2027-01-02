// DUMMY DATA: what GET /students/:studentId/exam-course is expected to return.
// Used by services/studentApi.js until the server has the endpoint.
import { dummyStudents } from './dummyStudents'

const COURSES = {
  JEE: ['JEE Main + Advanced (2 years)', 'JEE Main crash course', 'JEE Dropper batch'],
  NEET: ['NEET UG (2 years)', 'NEET Dropper batch', 'NEET crash course'],
  CUET: ['CUET UG Science', 'CUET UG Commerce', 'CUET UG Humanities'],
}
const MODES = ['Offline', 'Online', 'Hybrid']
const BRANCHES = ['Main campus', 'City centre', 'North branch']
const FEES = [85000, 120000, 65000, 150000, 98000]
const EXAMS = ['JEE', 'NEET', 'CUET']

// Returns the response for one student, or null if there is no such student.
export function getDummyExamCourse(studentId) {
  const i = dummyStudents.findIndex((s) => s.id === studentId)
  if (i === -1) return null
  const s = dummyStudents[i]
  const courses = COURSES[s.exam] ?? COURSES.JEE
  const switchStatus = ['none', 'pending', 'none', 'approved', 'none', 'rejected'][i % 6]
  const switchTo = EXAMS.find((e) => e !== s.exam)

  return {
    exam: s.exam,
    institute: { name: s.institute, city: s.address.city },
    course: courses[i % courses.length],
    batch: {
      startDate: '2026-04-01',
      endDate: '2027-03-31',
      mode: MODES[i % MODES.length],
      branch: BRANCHES[i % BRANCHES.length],
    },
    courseFee: FEES[i % FEES.length],
    // Filled only when the student asked for an institute that is not in the catalogue.
    instituteRequest:
      i % 5 === 2
        ? {
            name: 'Vidya Coaching Centre',
            city: s.address.city,
            course: courses[0],
            proofFile: 'fee-receipt.pdf',
          }
        : null,
    // A student may ask to switch exam once, before any fee is paid.
    examSwitch:
      switchStatus === 'none'
        ? { status: 'none' }
        : {
            status: switchStatus,
            from: s.exam,
            to: switchTo,
            requestedAt: `2026-12-${String(1 + (i % 20)).padStart(2, '0')}`,
          },
  }
}
