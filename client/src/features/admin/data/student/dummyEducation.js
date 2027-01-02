// DUMMY DATA: what GET /students/:studentId/education is expected to return.
// Used by services/studentApi.js until the server has the endpoint.
import { dummyStudents } from './dummyStudents'

const BOARDS = ['CBSE', 'State board', 'ICSE', 'Other']
const MEDIUMS = ['Hindi', 'English', 'Other']
const SCHOOL_TYPES = ['Government', 'Private', 'Aided']
const TEACHERS = ['Mr. Anil Mishra', 'Mrs. Rekha Devi', 'Mr. Prakash Rao', '']

// Returns the response for one student, or null if there is no such student.
export function getDummyEducation(studentId) {
  const i = dummyStudents.findIndex((s) => s.id === studentId)
  if (i === -1) return null
  const s = dummyStudents[i]
  const isDropper = s.studentType === 'Dropper'
  const type = SCHOOL_TYPES[i % SCHOOL_TYPES.length]
  const teacher = TEACHERS[i % TEACHERS.length]

  return {
    school: {
      name: `${type === 'Government' ? 'Govt. Senior Secondary School' : 'Saraswati Vidya Mandir'}, ${s.address.city}`,
      address: `${s.address.city}, ${s.address.district}, ${s.address.state} - ${s.address.pinCode}`,
      board: BOARDS[i % BOARDS.length],
      medium: MEDIUMS[i % MEDIUMS.length],
      type,
      affiliationNumber: i % 3 === 2 ? '' : String(1030000 + i * 731),
      currentClass: s.studentType,
      currentRollNumber: i % 4 === 3 ? '' : String(12 + i * 7),
      teacherName: teacher,
      teacherPhone: teacher ? `94XXXXXX${String(20 + i).slice(-2)}` : '',
    },
    class10: {
      rollNumber: String(2400100 + i * 113),
      percentage: 72 + ((i * 7) % 26) + 0.4,
      passedOn: isDropper ? '2023-05' : '2024-05',
    },
    // Only droppers have finished Class 12.
    class12: isDropper
      ? { percentage: 68 + ((i * 5) % 28) + 0.2, rollNumber: String(2600200 + i * 97), passedOn: '2025-05' }
      : null,
  }
}
