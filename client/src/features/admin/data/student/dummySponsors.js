// DUMMY DATA: what GET /students/:studentId/sponsors is expected to return.
// Used by services/studentApi.js until the server has the endpoint.
// Only donors who chose to be public are named; no donor contact details are sent.
import { dummyStudents, getStudentFullName } from './dummyStudents'
import { getDummyFeeNeed } from './dummyFeeNeed'

const DONORS = [
  { displayName: 'Anita Deshmukh', donorType: 'Individual' },
  { displayName: 'Anonymous donor', donorType: 'Individual' },
  { displayName: 'Tata Steel Foundation', donorType: 'Corporate' },
  { displayName: 'Pratham Trust', donorType: 'NGO' },
  { displayName: 'Office of MLA, Nalanda', donorType: 'MP-MLA' },
]
const NOTES = [
  'Thank you for believing in me. I will make you proud.',
  'Your support means my family can breathe easier. Thank you!',
  '',
]
const NOTE_STATUSES = ['pending', 'approved', 'rejected']

// Returns the response for one student, or null if there is no such student.
export function getDummySponsors(studentId) {
  const i = dummyStudents.findIndex((s) => s.id === studentId)
  if (i === -1) return null
  const { verifiedNeed, fundedSoFar, remaining } = getDummyFeeNeed(studentId)
  const count = fundedSoFar > 0 ? (i % 3) + 1 : 0

  const sponsors = Array.from({ length: count }, (_, n) => {
    const donor = DONORS[(i + n) % DONORS.length]
    const note = NOTES[(i + n) % NOTES.length]
    const day = String(((i + n * 3) % 20) + 1).padStart(2, '0')
    return {
      id: `${studentId}_sponsor_${n + 1}`,
      displayName: donor.displayName,
      donorType: donor.donorType,
      donationDate: `2026-11-${day}`,
      allocationDate: `2026-12-${day}`,
      thankYouNote: note ? { text: note, status: NOTE_STATUSES[(i + n) % NOTE_STATUSES.length] } : null,
    }
  })

  return { verifiedNeed, funded: fundedSoFar, remaining, sponsors }
}

export const FUNDING_STATUSES = ['Not funded', 'Partly funded', 'Fully funded']

function fundingStatus({ funded, remaining }) {
  if (!funded) return 'Not funded'
  return remaining > 0 ? 'Partly funded' : 'Fully funded'
}

// DUMMY DATA: what GET /sponsors is expected to return.
// One row per student whose need is verified (so they can be sponsored), most remaining first.
export function getDummySponsorList() {
  return dummyStudents
    .map((s) => {
      const data = getDummySponsors(s.id)
      if (data.verifiedNeed == null) return null
      return {
        id: s.id,
        student: {
          id: s.id,
          name: getStudentFullName(s),
          applicationId: s.applicationId,
          exam: s.exam,
          institute: s.institute,
        },
        verifiedNeed: data.verifiedNeed,
        funded: data.funded,
        remaining: data.remaining,
        fundingStatus: fundingStatus(data),
        sponsorCount: data.sponsors.length,
        pendingNotes: data.sponsors.filter((sp) => sp.thankYouNote?.status === 'pending').length,
      }
    })
    .filter(Boolean)
    .sort((a, b) => b.remaining - a.remaining)
}
