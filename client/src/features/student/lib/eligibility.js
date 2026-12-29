import { approvedInstituteCount } from '@/features/student/data/sampleStudent'

const MINIMUM_CLASS_10 = { JEE: 60, NEET: 70, CUET: 60 }

export const getMinimumClass10 = (exam) => MINIMUM_CLASS_10[exam]

// True once every eligibility question has an answer.
export const hasAnswers = ({ studentClass, passingYear, exam, class10, income, state }) =>
  [studentClass, exam, class10, income, state].every(Boolean) &&
  (studentClass !== 'Dropper' || Boolean(passingYear))

// Returns an error per answer that does not qualify, plus the approved institutes nearby.
export const checkEligibility = ({ studentClass, passingYear, exam, class10, income, state }) => {
  const errors = {}
  const minimum = MINIMUM_CLASS_10[exam]
  const percentage = Number(class10)

  if (studentClass === 'Dropper' && passingYear === '2024 or earlier') {
    errors.passingYear = 'More than 1 drop year. Droppers must have passed Class 12 in 2025 or 2026.'
  }

  if (!(percentage >= minimum && percentage <= 100)) {
    const meetsCuet = exam === 'NEET' && percentage >= MINIMUM_CLASS_10.CUET && percentage <= 100
    errors.class10 = `${exam} needs ${minimum}% or more.${meetsCuet ? ' You meet the minimum for CUET (60%).' : ''}`
  }

  if (income === 'More than ₹3 lakh') {
    errors.income = 'Family income must be ₹3 lakh a year or less.'
  }

  return {
    errors,
    isEligible: Object.keys(errors).length === 0,
    institutes: approvedInstituteCount[state] ?? 0,
  }
}

export const summariseAnswers = ({ studentClass, exam, class10, income, state }) =>
  [studentClass, exam, `Class 10: ${class10}%`, income, state].join(' · ')
