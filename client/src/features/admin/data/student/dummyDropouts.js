// DUMMY DATA: what GET /dropouts and GET /dropouts/:studentId are expected to return.
// Used by services/dropoutApi.js until the server has the endpoints.
// Built from dummyHistory, so the dropped date and stage match the History tab.
import { dummyStudents, getStudentFullName } from './dummyStudents'
import { getDropStage, getDummyHistory } from './dummyHistory'

const REASONS = [
  'Family moved to another city.',
  'Health problems; could not attend classes.',
  'Started a job to support the family.',
]

function buildDropout(s, i) {
  if (s.status !== 'Dropped') return null
  const { changes } = getDummyHistory(s.id)
  const dropped = changes[changes.length - 1]

  return {
    id: s.id,
    droppedAt: dropped.at,
    stage: getDropStage(i),
    reason: REASONS[i % REASONS.length],
    student: {
      id: s.id,
      name: getStudentFullName(s),
      applicationId: s.applicationId,
      studentType: s.studentType,
      exam: s.exam,
      institute: s.institute,
    },
  }
}

// Most recent first.
export function getDummyDropouts() {
  return dummyStudents
    .map(buildDropout)
    .filter(Boolean)
    .sort((a, b) => b.droppedAt.localeCompare(a.droppedAt))
}

// Returns one dropout, or null if the student does not exist or has not dropped.
export function getDummyDropout(studentId) {
  return getDummyDropouts().find((d) => d.id === studentId) ?? null
}
