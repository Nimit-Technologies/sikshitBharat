import { institute } from '@/features/student/data/sampleStudent'
import { photoChoices } from '@/features/student/data/options'
import { toNumber } from '@/features/student/lib/format'

const sum = (rows) => rows.reduce((total, row) => total + toNumber(row.amount), 0)

export const getCourse = (courseId) =>
  institute.courses.find((course) => course.id === courseId) ?? institute.courses[0]

// "Jan 2027 – May 2027 · Kankarbagh · Classroom" → "Jan 2027 batch"
export const getBatchLabel = (batch) => `${batch.split(' – ')[0]} batch`

export const isPhotoShown = ({ photo }) => photo === photoChoices[0]

// Input props for an amount in rupees, such as "1,80,000".
export const amountProps = { inputMode: 'numeric', pattern: '[0-9,]+', title: 'Numbers only' }

export const getRequestedNeed = ({ courseId, costs, deductions }) =>
  Math.max(0, getCourse(courseId).fee + sum(costs) - sum(deductions))

export const getRequiredDocuments = ({ studentClass }) => [
  'class10',
  'aadhaar',
  'income',
  'schoolId',
  'bonafide',
  'photo',
  ...(studentClass === 'Dropper' ? ['class12'] : []),
]

// Class 10 needs no upload once it has been fetched from DigiLocker.
export const getMissingDocuments = (eligibility, files) =>
  getRequiredDocuments(eligibility).filter(
    (key) => !files[key] && !(key === 'class10' && eligibility.digilocker),
  )

// Sponsors see a ten-point band, never the exact marks.
export const getMarksBand = (percentage) => {
  const start = Math.min(90, Math.floor(Number(percentage) / 10) * 10)
  return `${start}–${start + 10}%`
}
