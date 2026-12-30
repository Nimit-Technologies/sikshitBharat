import assert from 'node:assert/strict'
import { test } from 'node:test'
import { getScoresIssue, getStatus, getUpdateBlocker, isLate } from './progress.rules.js'

const day = (value) => new Date(value)
const batch = { startDate: day('2027-01-11'), endDate: day('2027-05-31') }
const april = { month: day('2027-04-01'), batch, isSubmitting: true }

test('an update can be changed until the 7th of the next month', () => {
  const entry = { submittedAt: day('2027-05-02') }
  assert.equal(getUpdateBlocker({ ...april, entry }, day('2027-05-07')), null)
  assert.ok(getUpdateBlocker({ ...april, entry }, day('2027-05-08')))
  assert.ok(getUpdateBlocker({ ...april, entry, isSubmitting: false }, day('2027-05-07')))
})

test('a missed update can still be sent late', () => {
  assert.equal(getUpdateBlocker(april, day('2027-05-20')), null)
  // 7 May, 23:00 and 8 May, 00:30 in India
  assert.equal(isLate({ month: april.month, submittedAt: day('2027-05-07T17:30:00Z') }), false)
  assert.equal(isLate({ month: april.month, submittedAt: day('2027-05-07T19:00:00Z') }), true)
})

test('only months of the course that have started are open', () => {
  assert.ok(getUpdateBlocker(april, day('2027-03-31')))
  assert.equal(getUpdateBlocker({ ...april, month: day('2027-01-01') }, day('2027-05-01')), null)
  assert.ok(getUpdateBlocker({ ...april, month: day('2026-12-01') }, day('2027-05-01')))
  assert.ok(getUpdateBlocker({ ...april, month: day('2027-06-01') }, day('2027-06-02')))
})

test('attendance below 75% is at risk', () => {
  assert.equal(getStatus(74.9), 'AT_RISK')
  assert.equal(getStatus(75), 'ACTIVE')
  assert.equal(getStatus(null), 'ACTIVE')
})

test('a submitted update needs every subject', () => {
  const subjects = ['Physics', 'Chemistry']
  assert.equal(getScoresIssue({ Physics: 0, Chemistry: 70 }, subjects, true), null)
  assert.ok(getScoresIssue({ Physics: 60 }, subjects, true))
  assert.equal(getScoresIssue({ Physics: 60 }, subjects, false), null)
  assert.ok(getScoresIssue({ Music: 60 }, subjects, false))
})
