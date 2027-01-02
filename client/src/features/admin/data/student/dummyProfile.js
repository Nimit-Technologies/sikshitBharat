// DUMMY DATA: what GET /students/:studentId/profile returns and PATCH /students/:studentId/profile saves.
// Used by services/studentApi.js until the server has the endpoints.
// Edits are kept in memory, so they last until the page is reloaded.
import { dummyStudents } from './dummyStudents'

// Choices offered in the edit form.
export const GENDERS = ['Male', 'Female', 'Other']
export const CASTE_CATEGORIES = ['General', 'OBC', 'SC', 'ST', 'EWS']
export const INCOME_BANDS = ['<₹1L', '1–2L', '2–3L']
export const DROP_YEARS = [1, 2, 3]

const edits = new Map()

function toProfile(s) {
  return {
    firstName: s.firstName,
    middleName: s.middleName,
    lastName: s.lastName,
    mobile: s.mobile,
    mobileVerified: s.mobileVerified,
    alternateMobile: s.alternateMobile,
    email: s.email,
    emailVerified: s.emailVerified,
    gender: s.gender,
    dateOfBirth: s.dateOfBirth,
    studentType: s.studentType,
    dropYears: s.dropYears,
    casteCategory: s.casteCategory,
    familyIncomeBand: s.familyIncomeBand,
    photoConsent: s.photoConsent,
    shortStory: s.shortStory,
    address: { ...s.address },
  }
}

// Returns one student's profile, or null if there is no such student.
export function getDummyProfile(studentId) {
  const student = dummyStudents.find((s) => s.id === studentId)
  if (!student) return null
  return { ...toProfile(student), ...edits.get(studentId) }
}

// Saves the edited fields and returns the updated profile, or null if there is no such student.
export function updateDummyProfile(studentId, values) {
  if (!dummyStudents.some((s) => s.id === studentId)) return null
  edits.set(studentId, { ...edits.get(studentId), ...values })
  return getDummyProfile(studentId)
}
