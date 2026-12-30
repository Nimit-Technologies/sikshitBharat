// Names of the API's document types.
export const documentLabels = {
  CLASS10_MARKSHEET: 'Class 10 marksheet / certificate',
  CLASS12_MARKSHEET: 'Class 12 marksheet',
  AADHAAR_MASKED: 'Masked Aadhaar',
  INCOME_PROOF: 'Income proof',
  SCHOOL_ID: 'School ID card',
  BONAFIDE: 'Bonafide certificate',
  PHOTO: 'Photo',
  CASTE_CERTIFICATE: 'Caste certificate',
}

const sections = {
  consent: { label: 'Guardian and consent', path: '/student/consent' },
  about: { label: 'About you', path: '/student/about-you' },
  school: { label: 'School and marks', path: '/student/school' },
  courseFee: { label: 'Course and fee', path: '/student/course-fee' },
  story: { label: 'Your story', path: '/student/story' },
}

// Where to fix something a verifier asked for: a section of the application or a document type.
export const getRequestedItem = (item) =>
  sections[item] ?? {
    label: documentLabels[item] ?? item,
    path: item === 'INCOME_PROOF' ? '/student/income-proof' : '/student/documents',
  }
