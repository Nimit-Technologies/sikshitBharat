// Only for the hint beside the exam; the API decides who can apply.
const MINIMUM_CLASS_10 = { JEE: 60, NEET: 70, CUET: 60 }

export const getMinimumClass10 = (exam) => MINIMUM_CLASS_10[exam]

// True once every eligibility question has an answer.
export const hasAnswers = ({ studentClass, passingYear, exam, class10, income, state }) =>
  [studentClass, exam, class10, income, state].every(Boolean) &&
  (studentClass !== 'Dropper' || Boolean(passingYear))

// The question each of the API's rules is about.
const RULE_FIELDS = {
  CLASS12_YEAR_IN_FUTURE: 'passingYear',
  TOO_MANY_DROP_YEARS: 'passingYear',
  CLASS10_BELOW_MIN: 'class10',
  INCOME_ABOVE_MAX: 'income',
}

// One error per answer that does not qualify.
export const getRuleErrors = (failedRules = []) =>
  Object.fromEntries(failedRules.map(({ rule, message }) => [RULE_FIELDS[rule], message]))

export const summariseAnswers = ({ studentClass, exam, class10, income, state }) =>
  [studentClass, exam, `Class 10: ${class10}%`, income, state].join(' · ')
