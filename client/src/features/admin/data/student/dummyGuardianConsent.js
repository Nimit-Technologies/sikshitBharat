// DUMMY DATA: what GET /students/:studentId/guardian-consent is expected to return.
// Used by services/studentApi.js until the server has the endpoint.
import { dummyStudents } from './dummyStudents'

const RELATIONSHIPS = ['Father', 'Mother', 'Legal guardian', 'Grandparent', 'Sibling', 'Other']
const OCCUPATIONS = ['Farmer', 'Tailor', 'Auto-rickshaw driver', 'Daily wage worker', 'Shopkeeper', '']
const FIRST_NAMES = ['Ramesh', 'Sunita', 'Mahesh', 'Kamla', 'Suresh', 'Geeta', 'Rajendra', 'Savitri']

// True if someone born on `dob` ('YYYY-MM-DD') is 18 or over today.
function isAdult(dob) {
  const now = new Date()
  const cutoff = `${now.getFullYear() - 18}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`
  return dob <= cutoff
}

// Returns the response for one student, or null if there is no such student.
export function getDummyGuardianConsent(studentId) {
  const i = dummyStudents.findIndex((s) => s.id === studentId)
  if (i === -1) return null
  const student = dummyStudents[i]
  const adult = isAdult(student.dateOfBirth)
  const relationship = RELATIONSHIPS[i % RELATIONSHIPS.length]
  const day = String((i % 27) + 1).padStart(2, '0')

  return {
    guardian: {
      firstName: FIRST_NAMES[i % FIRST_NAMES.length],
      lastName: ['Legal guardian', 'Other'].includes(relationship) ? 'Kumar' : student.lastName,
      relationship,
      mobile: `97XXXXXX${String(10 + i).slice(-2)}`,
      mobileVerified: i % 5 !== 4,
      email: i % 3 === 0 ? `guardian${i + 1}@example.com` : '',
      aadhaarLast4: i % 4 === 1 ? '' : String(1000 + i * 271).slice(-4),
      occupation: OCCUPATIONS[i % OCCUPATIONS.length],
    },
    consent: {
      // Under 18: guardian OTP + signed form.
      otpVerifiedAt: adult ? null : `2026-11-${day}T11:30:00`,
      signedForm: adult ? null : { fileName: 'guardian-consent.pdf', url: null },
      textVersion: 'v1.0',
      // 18 or over: the student consents themself.
      selfConsent: { required: adult, done: adult && i % 3 !== 2, date: adult ? `2026-12-${day}` : null },
    },
  }
}
