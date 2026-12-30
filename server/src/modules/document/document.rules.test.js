import assert from 'node:assert/strict'
import { test } from 'node:test'
import { detectFileType, getUploadBlocker } from './document.rules.js'

test('the file type comes from the content', () => {
  assert.equal(detectFileType(Buffer.from('%PDF-1.7')), 'application/pdf')
  assert.equal(detectFileType(Buffer.from([0xff, 0xd8, 0xff, 0xe0])), 'image/jpeg')
  assert.equal(detectFileType(Buffer.from('<html>')), undefined)
  assert.equal(detectFileType(Buffer.alloc(0)), undefined)
})

test('after submitting, only requested documents can change', () => {
  const application = {
    status: 'INFO_REQUESTED',
    infoRequests: [{ items: ['INCOME_PROOF'], repliedAt: null }],
  }
  assert.equal(getUploadBlocker(application, 'INCOME_PROOF'), null)
  assert.ok(getUploadBlocker(application, 'BONAFIDE'))
  assert.ok(getUploadBlocker(application, 'FEE_PROOF'))
})

test('scorecards open after enrolling', () => {
  assert.ok(getUploadBlocker({ status: 'DRAFT', consent: {} }, 'SCORECARD'))
  assert.equal(getUploadBlocker({ status: 'ENROLLED' }, 'SCORECARD'), null)
})
