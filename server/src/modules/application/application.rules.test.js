import assert from 'node:assert/strict'
import { test } from 'node:test'
import {
  getAcademicYear,
  getClass10Pct,
  getCompletedSteps,
  getConsentBlocker,
  getConsentType,
  getEditBlocker,
  getIncomeProofIssue,
  getRequestedNeed,
  getStoryIssue,
  getSubmissionIssues,
} from './application.rules.js'

const day = (value) => new Date(value)
const today = day('2026-12-30')
const rules = {
  maxFamilyIncome: 3_00_000 * 100,
  minClass10Pct: 60,
  maxDropYears: 1,
  incomeCertCutoff: day('2026-04-01'),
}

const incomeProof = { type: 'INCOME_PROOF', annualIncome: 1_80_000 * 100, issueDate: day('2026-06-10') }
const complete = {
  status: 'DRAFT',
  createdAt: day('2026-12-01'),
  studentType: 'CLASS_12',
  targetExam: 'JEE',
  incomeBand: 'FROM_1L_TO_2L',
  cuetSubjects: [],
  eligibilityCheck: { studentType: 'CLASS_12', targetExam: 'JEE', state: 'Bihar' },
  consent: {},
  student: { gender: 'FEMALE', address: {}, story: 'My story' },
  education: { class10Pct: '78.4' },
  batch: { course: { exam: 'JEE', institute: { status: 'APPROVED', address: { state: 'Bihar' } } } },
  instituteRequests: [],
  infoRequests: [],
  documents: [
    incomeProof,
    ...['CLASS10_MARKSHEET', 'AADHAAR_MASKED', 'SCHOOL_ID', 'BONAFIDE', 'PHOTO'].map((type) => ({ type })),
  ],
}
const sections = (changes) =>
  getSubmissionIssues({ ...complete, ...changes }, rules, today).map(({ section }) => section)

test('a complete application can be submitted', () => {
  assert.deepEqual(getSubmissionIssues(complete, rules, today), [])
  assert.deepEqual(getCompletedSteps(complete), [1, 2, 3, 4, 5, 6])
})

test('each missing part is reported', () => {
  assert.deepEqual(sections({ consent: null }), ['consent'])
  assert.deepEqual(sections({ batch: null }), ['courseFee'])
  assert.deepEqual(sections({ documents: [incomeProof] }), Array(5).fill('documents'))
  assert.deepEqual(sections({ education: { class10Pct: '59.9' } }), ['eligibility'])
})

test('a batch for another exam or state no longer counts', () => {
  assert.deepEqual(sections({ targetExam: 'CUET', cuetSubjects: ['English'] }), ['courseFee'])
  assert.deepEqual(sections({ eligibilityCheck: { ...complete.eligibilityCheck, state: 'Goa' } }), [
    'courseFee',
  ])
})

test('a requested institute finishes step 4 but does not allow submitting', () => {
  const requested = { batch: null, instituteRequests: [{ status: 'PENDING', exam: 'JEE' }] }
  assert.ok(getCompletedSteps({ ...complete, ...requested }).includes(4))
  assert.deepEqual(sections(requested), ['courseFee'])
})

test('income proof must match the band and be recent', () => {
  const issue = (changes) =>
    getIncomeProofIssue({ ...incomeProof, ...changes }, 'FROM_1L_TO_2L', rules, today)
  assert.equal(issue({}), null)
  assert.ok(issue({ annualIncome: 2_50_000 * 100 }))
  assert.ok(issue({ annualIncome: 90_000 * 100 }))
  assert.ok(issue({ annualIncome: 3_40_000 * 100 }))
  assert.ok(issue({ issueDate: day('2026-04-01') }))
  assert.ok(issue({ issueDate: day('2026-12-31') }))
  assert.ok(issue({ annualIncome: null }))
})

test('age and the guardian’s number decide the consent', () => {
  const type = (dob, guardianPhone) =>
    getConsentType({ dob: day(dob), guardianPhone, studentPhone: '+919876543210' }, today)
  assert.equal(type('2008-12-30', '+919123456780'), 'SELF')
  assert.equal(type('2008-12-31', '+919123456780'), 'GUARDIAN')
  assert.equal(type('2009-03-12', '+919876543210'), 'GUARDIAN_SHARED_PHONE')
})

test('each kind of consent has its own requirements', () => {
  const guardian = { firstName: 'Sunita', lastName: 'Devi' }
  assert.ok(getConsentBlocker('SELF', { guardian, otp: '123456' }))
  assert.equal(getConsentBlocker('SELF', { guardian, selfConsent: true }), null)
  assert.ok(getConsentBlocker('GUARDIAN', { guardian, selfConsent: true }))
  assert.equal(getConsentBlocker('GUARDIAN', { guardian, otp: '123456' }), null)

  const shared = { guardian, otp: '123456', typedName: 'sunita devi', declaration: true }
  assert.equal(getConsentBlocker('GUARDIAN_SHARED_PHONE', shared), null)
  assert.ok(getConsentBlocker('GUARDIAN_SHARED_PHONE', { ...shared, typedName: 'Sunita' }))
  assert.ok(getConsentBlocker('GUARDIAN_SHARED_PHONE', { ...shared, declaration: false }))
})

test('what can be changed depends on the status', () => {
  assert.equal(getEditBlocker({ status: 'DRAFT', consent: null }, 'consent'), null)
  assert.ok(getEditBlocker({ status: 'DRAFT', consent: null }, 'about'))
  assert.equal(getEditBlocker({ status: 'DRAFT', consent: {} }, 'about'), null)
  assert.ok(getEditBlocker({ status: 'EXPIRED', consent: {} }, 'about'))
  assert.ok(getEditBlocker({ status: 'SUBMITTED', consent: {} }, 'about'))

  const requested = (repliedAt) => ({
    status: 'INFO_REQUESTED',
    infoRequests: [{ items: ['school'], repliedAt }],
  })
  assert.equal(getEditBlocker(requested(null), 'school'), null)
  assert.ok(getEditBlocker(requested(null), 'about'))
  assert.ok(getEditBlocker(requested(today), 'school'))
})

test('the need is costs less deductions, never below zero', () => {
  const cost = { kind: 'COST', amount: 60_000 }
  assert.equal(getRequestedNeed({ feeComponents: [cost, { kind: 'DEDUCTION', amount: 5_000 }] }), 55_000)
  assert.equal(getRequestedNeed({ feeComponents: [cost, { kind: 'DEDUCTION', amount: 90_000 }] }), 0)
})

test('small helpers', () => {
  assert.equal(getAcademicYear(new Date(2027, 0, 5)), '2026-27')
  assert.equal(getClass10Pct({ board: 'CBSE', cgpa: 8.2, pct: null }), 77.9)
  assert.equal(getClass10Pct({ board: 'ICSE', cgpa: 8.2, pct: 80 }), 80)
  const student = { firstName: 'Asha', lastName: 'Devi' }
  assert.ok(getStoryIssue('Call me on 98765 43210', student))
  assert.ok(getStoryIssue('I am asha devi from Bihar', student))
  assert.equal(getStoryIssue('I am Asha, born in 2009, and I scored 78 in 2025.', student), null)
})
