// DUMMY DATA: what GET /change-requests and GET /change-requests/:requestId are expected to return.
// Used by services/changeRequestApi.js until the server has the endpoints.
// Built from the exam switch in dummyExamCourse, so the Exam and course tab shows the same request.
import { dummyStudents, getStudentFullName } from './dummyStudents'
import { getDummyExamCourse } from './dummyExamCourse'
import { getDummyFeeNeed } from './dummyFeeNeed'

export const CHANGE_REQUEST_STATUSES = ['Waiting', 'Approved', 'Rejected']

const STATUS = { pending: 'Waiting', approved: 'Approved', rejected: 'Rejected' }

const REASONS = [
  'I am more interested in biology and want to become a doctor.',
  'My school results in maths were low, I want to try a different exam.',
  'My family wants me to prepare for a different stream.',
  'After the first mock tests I feel the other exam suits me better.',
]

function buildRequest(student, i) {
  const examCourse = getDummyExamCourse(student.id)
  const { examSwitch } = examCourse
  if (examSwitch.status === 'none') return null

  return {
    id: `cr_${student.id.replace('stu_', '')}`,
    status: STATUS[examSwitch.status],
    request: 'Exam switch (once per year, before any fee is paid)',
    requestedAt: examSwitch.requestedAt,
    currentExam: examSwitch.from,
    requestedExam: examSwitch.to,
    feePaid: getDummyFeeNeed(student.id).fundedSoFar > 0,
    reason: REASONS[i % REASONS.length],
    student: {
      id: student.id,
      name: getStudentFullName(student),
      applicationId: student.applicationId,
      studentType: student.studentType,
      academicYear: student.academicYear,
    },
    currentCourse: {
      institute: examCourse.institute.name,
      course: examCourse.course,
      batch: examCourse.batch,
      courseFee: examCourse.courseFee,
    },
  }
}

// Newest first.
export function getDummyChangeRequests() {
  return dummyStudents
    .map(buildRequest)
    .filter(Boolean)
    .sort((a, b) => b.requestedAt.localeCompare(a.requestedAt))
}

// Returns one request, or null if there is no such request.
export function getDummyChangeRequest(requestId) {
  return getDummyChangeRequests().find((r) => r.id === requestId) ?? null
}
