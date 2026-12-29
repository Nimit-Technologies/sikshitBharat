import { describe, expect, it } from 'vitest'
import { getMissingDocuments, getRequestedNeed } from '@/features/student/application/lib/application'
import { getMainNavigation } from '@/features/student/data/navigation'
import { checkEligibility, hasAnswers } from './eligibility'
import { getAge, getPublicName, parseDate } from './format'
import { getSignInPath, getSignUpPath, getStepBlocker } from './paths'

const answers = {
  studentClass: 'Class 12',
  passingYear: '',
  exam: 'NEET',
  class10: '78.4',
  income: '₹1–2 lakh',
  state: 'Bihar',
}

describe('eligibility', () => {
  it('accepts a student who meets every rule', () => {
    expect(checkEligibility(answers)).toMatchObject({ errors: {}, isEligible: true, institutes: 4 })
  })

  it.each([
    ['NEET', '69.9', false],
    ['NEET', '70', true],
    ['JEE', '60', true],
    ['CUET', '59', false],
    ['JEE', '101', false],
  ])('%s with %s%% in Class 10: %s', (exam, class10, isEligible) => {
    expect(checkEligibility({ ...answers, exam, class10 }).isEligible).toBe(isEligible)
  })

  it('refuses a high income and more than one drop year', () => {
    const { errors } = checkEligibility({
      ...answers,
      studentClass: 'Dropper',
      passingYear: '2024 or earlier',
      income: 'More than ₹3 lakh',
    })
    expect(Object.keys(errors)).toEqual(['passingYear', 'income'])
  })

  it('needs a passing year from droppers only', () => {
    expect(hasAnswers(answers)).toBe(true)
    expect(hasAnswers({ ...answers, studentClass: 'Dropper' })).toBe(false)
    expect(hasAnswers({ ...answers, exam: '' })).toBe(false)
  })
})

describe('step locking', () => {
  const ready = { eligibility: answers, mobile: '9876543210', completedSteps: [] }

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

  it('never blocks the overview, which has no step', () => {
    expect(getStepBlocker({ eligibility: {}, mobile: '', completedSteps: [] })).toBeNull()
  })

  it('locks the dashboard links to the steps until consent', () => {
    const locked = (steps) =>
      getMainNavigation(steps, 'Home')
        .filter((item) => item.isDisabled)
        .map((item) => item.label)
    expect(locked([])).toEqual(['Profile', 'Education', 'Fee need', 'Documents'])
    expect(locked([1])).toEqual([])
  })
})

describe('paths after signing in', () => {
  it('sends waitlisted students to the waitlist', () => {
    expect(getSignInPath({ isWaitlisted: true })).toBe('/student/waitlist')
    expect(getSignUpPath({ isWaitlisted: true })).toBe('/student/waitlist')
  })

  it('sends returning students home and new ones to the application', () => {
    expect(getSignInPath({})).toBe('/student/home')
    expect(getSignUpPath({})).toBe('/student/application')
  })
})

describe('dates and names', () => {
  it('refuses dates that do not exist', () => {
    expect(parseDate('31/02/2009')).toBeNull()
    expect(parseDate('12-03-2009')).toBeNull()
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
    const need = { courseId: 'target', costs: [{ amount: '5,000' }], deductions: [{ amount: '10,000' }] }
    expect(getRequestedNeed(need)).toBe(55000)
    expect(getRequestedNeed({ ...need, deductions: [{ amount: '9,00,000' }] })).toBe(0)
  })

  it('asks droppers for the Class 12 marksheet as well', () => {
    expect(getMissingDocuments(answers, {})).not.toContain('class12')
    expect(getMissingDocuments({ ...answers, studentClass: 'Dropper' }, {})).toContain('class12')
    expect(getMissingDocuments({ ...answers, digilocker: true }, {})).not.toContain('class10')
  })
})
