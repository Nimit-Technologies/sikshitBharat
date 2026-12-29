import assert from 'node:assert/strict'
import { test } from 'node:test'
import { academicStartYear, evaluateEligibility } from './eligibility.rules.js'

const rules = { maxFamilyIncome: 3_00_000 * 100, minClass10Pct: 60, maxDropYears: 1 }
const now = new Date(2026, 11, 29)
const answers = { studentType: 'CLASS_12', targetExam: 'JEE', class10Pct: 60, incomeBand: 'FROM_2L_TO_3L' }
const failed = (changes) =>
  evaluateEligibility({ ...answers, ...changes }, rules, now).failedRules.map(({ rule }) => rule)

test('the academic year starts in April', () => {
  assert.equal(academicStartYear(new Date(2027, 2, 31)), 2026)
  assert.equal(academicStartYear(new Date(2027, 3, 1)), 2027)
})

test('a student exactly at the limits is eligible', () => {
  assert.deepEqual(evaluateEligibility(answers, rules, now), { eligible: true, failedRules: [] })
})

test('low marks and a high income are refused', () => {
  assert.deepEqual(failed({ class10Pct: 59.9, incomeBand: 'ABOVE_3L' }), [
    'CLASS10_BELOW_MIN',
    'INCOME_ABOVE_MAX',
  ])
})

test('droppers may have one drop year', () => {
  const dropper = (class12PassingYear) => failed({ studentType: 'DROPPER', class12PassingYear })
  assert.deepEqual(dropper(2025), [])
  assert.deepEqual(dropper(2024), ['TOO_MANY_DROP_YEARS'])
  assert.deepEqual(dropper(2027), ['CLASS12_YEAR_IN_FUTURE'])
})
