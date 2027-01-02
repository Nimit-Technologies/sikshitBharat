import { photoChoices } from '@/features/student/data/options'
import { formatShortMonth, toNumber } from '@/features/student/lib/format'

const sum = (rows) => rows.reduce((total, row) => total + toNumber(row.amount), 0)

const modes = { CLASSROOM: 'Classroom', ONLINE: 'Online', HYBRID: 'Hybrid' }

// "Jan 2027 – May 2027 · Kankarbagh · Classroom"
export const getBatchDetails = ({ startDate, endDate, branch, mode }) =>
  [`${formatShortMonth(startDate)} – ${formatShortMonth(endDate)}`, branch, modes[mode]]
    .filter(Boolean)
    .join(' · ')

// "Jan 2027 batch"
export const getBatchLabel = (batch) => (batch ? `${formatShortMonth(batch.startDate)} batch` : '')

// "Aim Academy · NEET 2027 Target", from the application's batch.
export const getCourseLabel = (batch) =>
  batch ? `${batch.course.institute.name} · ${batch.course.exam} ${batch.course.name}` : ''

// The institute, course and batch for a batch id, from GET /institutes. Empty when it is not listed.
export const findBatch = (institutes, batchId) => {
  for (const institute of institutes) {
    for (const course of institute.courses) {
      const batch = course.batches.find(({ id }) => id === batchId)
      if (batch) return { institute, course, batch }
    }
  }
  return {}
}

export const isPhotoShown = ({ photo }) => photo === photoChoices[0]

// Input props for an amount in rupees, such as "1,80,000".
export const amountProps = { inputMode: 'numeric', pattern: '[0-9,]+', title: 'Numbers only' }

// In rupees. `courseFee` is the fee of the chosen batch.
export const getRequestedNeed = ({ courseFee, costs, deductions }) =>
  Math.max(0, courseFee + sum(costs) - sum(deductions))

export const getRequiredDocuments = ({ studentClass }) => [
  'CLASS10_MARKSHEET',
  'AADHAAR_MASKED',
  'INCOME_PROOF',
  'SCHOOL_ID',
  'BONAFIDE',
  'PHOTO',
  ...(studentClass === 'Dropper' ? ['CLASS12_MARKSHEET'] : []),
]

export const getMissingDocuments = (eligibility, documents) =>
  getRequiredDocuments(eligibility).filter((type) => !documents.some((document) => document.type === type))

// Sponsors see a ten-point band, never the exact marks.
export const getMarksBand = (percentage) => {
  const start = Math.min(90, Math.floor(Number(percentage) / 10) * 10)
  return `${start}–${start + 10}%`
}
