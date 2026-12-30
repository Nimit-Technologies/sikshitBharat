import { getEditBlocker } from '../application/application.rules.js'

// What a student can upload.
//   single: a new file replaces the old one
//   item:   what a verifier must ask for before it can change after submitting (default: the type)
//   status: for documents that are not part of the application form
//   types:  accepted files (default: all of FILE_TYPES)
export const UPLOADS = {
  CLASS10_MARKSHEET: { single: true },
  CLASS12_MARKSHEET: { single: true },
  AADHAAR_MASKED: { single: true },
  INCOME_PROOF: { single: true },
  SCHOOL_ID: { single: true },
  BONAFIDE: { single: true },
  PHOTO: { single: true, types: ['image/jpeg', 'image/png'] },
  CASTE_CERTIFICATE: { single: true },
  FEE_PROOF: { item: 'courseFee' },
  INSTITUTE_FEE_RECEIPT: { item: 'courseFee' },
  PROGRESS_REPORT: { status: 'ENROLLED' },
  SCORECARD: { single: true, status: 'ENROLLED' },
}

export const FILE_TYPES = {
  'application/pdf': { extension: 'pdf', signature: Buffer.from('%PDF-') },
  'image/jpeg': { extension: 'jpg', signature: Buffer.from([0xff, 0xd8, 0xff]) },
  'image/png': { extension: 'png', signature: Buffer.from('\x89PNG\r\n\x1a\n', 'latin1') },
}

// The type from the file's first bytes, or undefined. The name and header can say anything.
export const detectFileType = (file) =>
  Object.keys(FILE_TYPES).find((type) => {
    const { signature } = FILE_TYPES[type]
    return file.subarray(0, signature.length).equals(signature)
  })

// Why a document of this type cannot be changed now, or null.
export function getUploadBlocker(application, type) {
  const { status, item = type } = UPLOADS[type]
  if (!status) return getEditBlocker(application, item)
  return application.status === status ? null : 'This opens after you are enrolled'
}
