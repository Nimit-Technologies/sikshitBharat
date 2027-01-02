import { describe, expect, it } from 'vitest'
import { getMissingDocuments, getRequestedNeed } from '@/features/student/application/lib/application'
import { getMainNavigation } from '@/features/student/data/navigation'
import { hasAnswers } from './eligibility'
import { getAge, getPublicName, parseDate, toIsoDate, toIsoMonth } from './format'
import { fromAbout, fromAnswers, fromCourseFee, fromSchool, toStudent } from './mappers'
import { getPathAfterSaving, getStatusPath, getStepBlocker } from './paths'
import { getPendingMonths } from './progress'

const answers = {
  studentClass: 'Class 12',
  passingYear: '',
  exam: 'NEET',
  class10: '78.4',
  income: '₹1–2 lakh',
  state: 'Bihar',
}

describe('eligibility', () => {
  it('needs a passing year from droppers only', () => {
    expect(hasAnswers(answers)).toBe(true)
    expect(hasAnswers({ ...answers, studentClass: 'Dropper' })).toBe(false)
    expect(hasAnswers({ ...answers, exam: '' })).toBe(false)
  })
})

describe('step locking', () => {
  const ready = { eligibility: answers, mobile: '9876543210', status: 'DRAFT', completedSteps: [] }

  it('opens only step 1 before consent', () => {
    expect(getStepBlocker({ ...ready, step: 1 })).toBeNull()
    for (const step of [2, 3, 4, 5, 6, 7]) {
      expect(getStepBlocker({ ...ready, step })).toBe('/student/application')
    }
  })

  it('opens every step after consent', () => {
    for (const step of [2, 3, 4, 5, 6, 7]) {
      expect(getStepBlocker({ ...ready, step, completedSteps: [1] })).toBeNull()
    }
  })

  it('asks for the answers and the mobile first', () => {
    expect(getStepBlocker({ ...ready, step: 1, eligibility: {} })).toBe('/student/edit-answers')
    expect(getStepBlocker({ ...ready, step: 1, mobile: '' })).toBe('/student/verify-mobile')
  })

  it('needs an open draft', () => {
    expect(getStepBlocker({ ...ready, step: 1, status: undefined })).toBe('/student/application')
    expect(getStepBlocker({ ...ready, step: 1, status: 'EXPIRED' })).toBe('/student/draft-expired')
  })

  it('never blocks the overview, which has no step', () => {
    expect(getStepBlocker({ eligibility: {}, mobile: '', completedSteps: [] })).toBeNull()
  })

  it('locks the dashboard links to the steps until consent', () => {
    const locked = (completedSteps) =>
      getMainNavigation({ completedSteps, status: 'DRAFT' }, 'Home')
        .filter((item) => item.isDisabled)
        .map((item) => item.label)
    expect(locked([])).toEqual(['Profile', 'Education', 'Fee need', 'Documents'])
    expect(locked([1])).toEqual([])
  })
})

describe('paths', () => {
  it('finds the page for each status', () => {
    expect(getStatusPath(undefined)).toBe('/student/application')
    expect(getStatusPath('REJECTED')).toBe('/student/not-approved')
    expect(getStatusPath('LISTED')).toBe('/student/info-requested')
  })

  it('goes back to the verifier’s list after a fix', () => {
    expect(getPathAfterSaving('DRAFT', '/student/school')).toBe('/student/school')
    expect(getPathAfterSaving('INFO_REQUESTED', '/student/school')).toBe('/student/info-requested')
  })
})

describe('monthly updates', () => {
  const batch = { startDate: '2026-11-01T00:00:00.000Z', endDate: '2027-01-31T00:00:00.000Z' }

  it('lists the months without a submitted update, up to today or the end of the course', () => {
    const entries = [
      { month: '2026-11-01T00:00:00.000Z', submittedAt: '2026-12-02T00:00:00.000Z' },
      { month: '2026-12-01T00:00:00.000Z', submittedAt: null },
    ]
    expect(getPendingMonths(batch, entries, '2026-12-30')).toEqual(['2026-12'])
    expect(getPendingMonths(batch, [], '2027-06-01')).toEqual(['2026-11', '2026-12', '2027-01'])
    expect(getPendingMonths(batch, [], '2026-10-20')).toEqual([])
  })
})

describe('dates and names', () => {
  it('refuses dates that do not exist', () => {
    expect(parseDate('31/02/2009')).toBeNull()
    expect(parseDate('12-03-2009')).toBeNull()
  })

  it('writes dates and months the way the API reads them', () => {
    expect(toIsoDate('12/03/2009')).toBe('2009-03-12')
    expect(toIsoMonth('Mar 2025')).toBe('2025-03')
  })

  it('turns 18 on the birthday', () => {
    expect(getAge('12/03/2009', new Date(2027, 2, 11))).toBe(17)
    expect(getAge('12/03/2009', new Date(2027, 2, 12))).toBe(18)
    expect(getAge('12/03/2030', new Date(2027, 2, 12))).toBeNull()
  })

  it('shows sponsors only the surname initial', () => {
    expect(getPublicName({ firstName: 'Asha', lastName: 'Devi' })).toBe('Asha D.')
    expect(getPublicName({ firstName: 'Asha', lastName: '' })).toBe('Asha')
  })
})

describe('application', () => {
  it('adds costs, takes off deductions and never goes below zero', () => {
    const need = { courseFee: 60000, costs: [{ amount: '5,000' }], deductions: [{ amount: '10,000' }] }
    expect(getRequestedNeed(need)).toBe(55000)
    expect(getRequestedNeed({ ...need, deductions: [{ amount: '9,00,000' }] })).toBe(0)
  })

  it('asks droppers for the Class 12 marksheet as well', () => {
    expect(getMissingDocuments(answers, [])).not.toContain('CLASS12_MARKSHEET')
    expect(getMissingDocuments({ ...answers, studentClass: 'Dropper' }, [])).toContain('CLASS12_MARKSHEET')
    expect(getMissingDocuments(answers, [{ type: 'PHOTO' }])).not.toContain('PHOTO')
  })
})

// What a form sends must come back as the same values.
describe('translation to and from the API', () => {
  const me = { user: { phone: '+919876543210' }, waitlist: [] }
  const account = { firstName: 'Asha', lastName: 'Devi', email: 'a@example.com' }
  const base = {
    status: 'DRAFT',
    completedSteps: [],
    infoRequests: [],
    instituteRequests: [],
    feeComponents: [],
  }
  const read = (application, eligibility = fromAnswers(answers)) =>
    toStudent({ me: { ...me, eligibility }, application: { ...base, ...application }, account })

  it('keeps the eligibility answers', () => {
    expect(read({}).eligibility).toEqual(answers)
    const dropper = { ...answers, studentClass: 'Dropper', passingYear: '2025' }
    expect(read({}, fromAnswers(dropper)).eligibility).toEqual(dropper)
  })

  it('uses the Google name until step 2 is filled in', () => {
    expect(read({}).about).toMatchObject({ firstName: 'Asha', lastName: 'Devi', gender: '' })
  })

  it('keeps step 2', () => {
    const about = {
      ...read({}).about,
      gender: 'Female',
      alternateMobile: '9123456789',
      addressLine1: 'Ward 4',
      district: 'Nalanda',
      city: 'Hilsa',
      pinCode: '801302',
      guardianAadhaar: '1234',
    }
    expect(read({ student: fromAbout(about) }).about).toEqual(about)
  })

  it('keeps step 3', () => {
    const { address, class10, ...school } = fromSchool(
      {
        ...read({}).school,
        name: 'GHS',
        board: 'CBSE',
        medium: 'Hindi',
        type: 'Government',
        class10Board: 'CBSE',
        class10Cgpa: '8.2',
        class10Passed: 'Mar 2025',
      },
      false,
    )
    expect(class10).toMatchObject({ pct: 78.4, cgpa: 8.2, passedOn: '2025-03' })
    const education = {
      ...school,
      schoolAddress: address,
      class10Board: class10.board,
      class10Pct: String(class10.pct),
      class10Cgpa: '8.20',
      class10PassedOn: '2025-03-01T00:00:00.000Z',
    }
    expect(read({ education }).school).toMatchObject({
      name: 'GHS',
      state: 'Bihar',
      medium: 'Hindi',
      type: 'Government',
      class10: '78.4',
      class10Cgpa: '8.2',
      class10Passed: 'Mar 2025',
    })
  })

  it('sends money in paise and leaves empty rows out', () => {
    const fee = fromCourseFee({
      batchId: 'b1',
      cuetSubjects: [],
      costs: [
        { type: 'Books', amount: '1,500', proof: 'd1' },
        { type: '', amount: '', proof: '' },
      ],
      deductions: [{ label: 'Village fund', amount: '4,000', isCustom: true }],
    })
    expect(fee.costs).toEqual([{ component: 'BOOKS', amount: 150000, proofDocumentId: 'd1' }])
    expect(fee.deductions).toEqual([{ deductionType: 'OTHER', label: 'Village fund', amount: 400000 }])
  })
})
