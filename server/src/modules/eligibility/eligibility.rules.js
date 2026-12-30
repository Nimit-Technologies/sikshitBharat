import { ACADEMIC_YEAR_START_MONTH, INCOME_BAND_MAX } from '../../config/constants.js'

// Calendar year in which the current academic year started (April to March).
export function academicStartYear(now = new Date()) {
  const year = now.getFullYear()
  return now.getMonth() >= ACADEMIC_YEAR_START_MONTH ? year : year - 1
}

// Pure eligibility check: no database access.
//   answers: validated eligibility answers (see eligibility.schema.js)
//   rules:   { maxFamilyIncome (paise), minClass10Pct, maxDropYears }
// Returns { eligible, failedRules: [{ rule, message, ... }] }.
export function evaluateEligibility(answers, rules, now = new Date()) {
  const failedRules = []

  if (answers.studentType === 'DROPPER') {
    const dropYears = academicStartYear(now) - answers.class12PassingYear
    if (dropYears < 0) {
      failedRules.push({
        rule: 'CLASS12_YEAR_IN_FUTURE',
        message: 'A dropper must have already passed Class 12.',
      })
    } else if (dropYears > rules.maxDropYears) {
      failedRules.push({
        rule: 'TOO_MANY_DROP_YEARS',
        message: `Only ${rules.maxDropYears} drop year is allowed.`,
        maxDropYears: rules.maxDropYears,
        dropYears,
      })
    }
  }

  if (answers.class10Pct < rules.minClass10Pct) {
    failedRules.push({
      rule: 'CLASS10_BELOW_MIN',
      message: `${answers.targetExam} needs ${rules.minClass10Pct}% or more in Class 10.`,
      minClass10Pct: rules.minClass10Pct,
    })
  }

  if (INCOME_BAND_MAX[answers.incomeBand] > rules.maxFamilyIncome) {
    failedRules.push({
      rule: 'INCOME_ABOVE_MAX',
      message: `Family income must be up to ₹${(rules.maxFamilyIncome / 100).toLocaleString('en-IN')} a year.`,
      maxFamilyIncome: rules.maxFamilyIncome,
    })
  }

  return { eligible: failedRules.length === 0, failedRules }
}
