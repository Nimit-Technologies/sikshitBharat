// DUMMY DATA: what GET /students/:studentId/application is expected to return.
// Used by services/studentApi.js until the server has the endpoint.
import { dummyStudents } from './dummyStudents'
import { getDummyGuardianConsent } from './dummyGuardianConsent'

const TOTAL_STEPS = 6
const STATUSES = [
  'Submitted',
  'Assigned',
  'Info requested',
  'Recommended',
  'Approved',
  'Rejected',
  'Listed',
  'Draft',
]

// Returns the response for one student, or null if there is no such student.
export function getDummyApplication(studentId) {
  const i = dummyStudents.findIndex((s) => s.id === studentId)
  if (i === -1) return null
  const student = dummyStudents[i]
  const status = STATUSES[i % STATUSES.length]
  const isDraft = status === 'Draft'
  const isDecided = ['Approved', 'Rejected', 'Listed'].includes(status)
  const day = String((i % 20) + 1).padStart(2, '0')

  // Consent status comes from the same data as the Guardian and consent tab.
  const { consent } = getDummyGuardianConsent(studentId)
  const selfConsent = consent.selfConsent.required
  const consentStatus = selfConsent
    ? { type: 'self', done: consent.selfConsent.done, date: consent.selfConsent.date }
    : { type: 'guardian', done: Boolean(consent.otpVerifiedAt), date: consent.otpVerifiedAt }

  return {
    academicYear: student.academicYear,
    targetExam: student.exam,
    currentStep: isDraft ? (i % (TOTAL_STEPS - 1)) + 1 : TOTAL_STEPS,
    totalSteps: TOTAL_STEPS,
    status,
    draftExpiresOn: isDraft ? `2027-01-${day}` : null,
    infoRequestedMessage:
      status === 'Info requested' ? 'Please upload a clearer copy of your Class 10 marksheet.' : '',
    consentStatus,
    declaration: isDraft
      ? { accepted: false, acceptedAt: null }
      : { accepted: true, acceptedAt: `2026-11-${day}T10:15:00` },
    submittedAt: isDraft ? null : `2026-11-${day}`,
    decidedAt: isDecided ? `2026-12-${day}` : null,
    rejectionReason: status === 'Rejected' ? 'Family income is above the eligible band.' : '',
  }
}
