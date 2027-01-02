// DUMMY DATA: what GET /students/:studentId/documents is expected to return.
// Used by services/studentApi.js until the server has the endpoint.
import { dummyStudents } from './dummyStudents'
import { getDummyGuardianConsent } from './dummyGuardianConsent'

const STATUSES = ['Verified', 'Pending', 'Pending', 'Rejected']

// Returns { documents: [...] } for one student, or null if there is no such student.
export function getDummyDocuments(studentId) {
  const i = dummyStudents.findIndex((s) => s.id === studentId)
  if (i === -1) return null
  const student = dummyStudents[i]
  const { guardian, consent } = getDummyGuardianConsent(studentId)
  const isDropper = student.studentType === 'Dropper'
  const isMinor = !consent.selfConsent.required
  const day = String((i % 20) + 1).padStart(2, '0')

  const docs = [
    {
      type: 'class10',
      name: 'Class 10 marksheet / certificate',
      extraFields: `Certificate no. ${2400100 + i * 113}`,
      source: 'DigiLocker',
    },
    isDropper && {
      type: 'class12',
      name: 'Class 12 marksheet (droppers)',
      extraFields: `Certificate no. ${2600200 + i * 97}`,
    },
    {
      type: 'aadhaar',
      name: 'Aadhaar (masked)',
      extraFields: `XXXX XXXX ${guardian.aadhaarLast4 || String(4000 + i).slice(-4)}`,
    },
    {
      type: 'income',
      name: 'Income proof',
      extraFields: `Income certificate · no. IC-${5100 + i} · ₹ ${student.familyIncomeBand} · 12/08/2026`,
    },
    { type: 'schoolId', name: 'School ID card', extraFields: `ID ${780 + i}` },
    { type: 'bonafide', name: 'Bonafide certificate', extraFields: `Certificate no. BF-${310 + i}` },
    { type: 'photo', name: 'Photo', extraFields: '' },
    isMinor && { type: 'guardianConsent', name: 'Guardian consent form (under 18)', extraFields: '' },
    student.casteCategory && {
      type: 'caste',
      name: 'Caste certificate (optional)',
      extraFields: `Certificate no. CC-${920 + i}`,
    },
  ].filter(Boolean)

  return {
    documents: docs.map((d, n) => ({
      id: `${studentId}_${d.type}`,
      name: d.name,
      extraFields: d.extraFields,
      status: STATUSES[(i + n) % STATUSES.length],
      source: d.source ?? 'Upload',
      uploadedAt: `2026-11-${day}`,
      duplicate: (i + n) % 9 === 4,
      remark: '',
      url: null,
    })),
  }
}
