import { INCOME_BAND_MAX, INCOME_BANDS } from '../../config/constants.js'
import { getAge } from '../../lib/date.js'
import { academicStartYear, evaluateEligibility } from '../eligibility/eligibility.rules.js'

// Pure rules of the application: no database access. `application` is the record that
// applicationRepository loads.

// The steps a student fills in. Step 7 is the review.
export const STEPS = { consent: 1, about: 2, school: 3, courseFee: 4, documents: 5, story: 6 }
export const REVIEW_STEP = 7

const ADULT_AGE = 18

export const getAcademicYear = (now) => {
  const start = academicStartYear(now)
  return `${start}-${String(start + 1).slice(-2)}`
}

// What the application copies from the eligibility answers.
export const fromEligibilityCheck = (check, now = new Date()) => ({
  eligibilityCheckId: check.id,
  targetExam: check.targetExam,
  studentType: check.studentType,
  incomeBand: check.incomeBand,
  dropYears: check.studentType === 'DROPPER' ? academicStartYear(now) - check.class12PassingYear : 0,
  // Class 11 students take the exam a year later than the others.
  examYear: academicStartYear(now) + (check.studentType === 'CLASS_11' ? 2 : 1),
})

// Why the student cannot change an item now, or null when they can.
//   item: a key of STEPS, or a DocumentType. InfoRequest.items holds the same names.
export function getEditBlocker(application, item) {
  if (application.status === 'EXPIRED') return 'This draft has expired. Start a new one.'
  if (application.status === 'DRAFT') {
    return item === 'consent' || application.consent ? null : 'Consent is needed first'
  }
  if (application.status === 'INFO_REQUESTED') {
    const isRequested = getOpenInfoRequests(application).some(({ items }) => items.includes(item))
    return isRequested ? null : 'Your verifier did not ask to change this'
  }
  return 'The application can no longer be changed'
}

export const getOpenInfoRequests = ({ infoRequests }) => infoRequests.filter(({ repliedAt }) => !repliedAt)

export function getConsentType({ dob, guardianPhone, studentPhone }, today) {
  if (getAge(dob, today) >= ADULT_AGE) return 'SELF'
  return guardianPhone === studentPhone ? 'GUARDIAN_SHARED_PHONE' : 'GUARDIAN'
}

// What is missing for this type of consent, or null. The code itself is checked separately.
export function getConsentBlocker(type, { guardian, selfConsent, typedName, declaration, otp }) {
  if (type === 'SELF') return selfConsent ? null : 'Tick the box to give your consent'
  if (type === 'GUARDIAN_SHARED_PHONE') {
    const guardianName = `${guardian.firstName} ${guardian.lastName}`.toLowerCase()
    if (typedName?.toLowerCase() !== guardianName) return 'The typed name must match the guardian’s name'
    if (!declaration) return 'The guardian must accept the declaration'
  }
  return otp ? null : 'Enter the code sent to the guardian'
}

export const hasDocument = ({ documents }, id, type) =>
  documents.some((document) => document.id === id && document.type === type)

export const getRequiredDocuments = ({ studentType }) => [
  'CLASS10_MARKSHEET',
  'AADHAAR_MASKED',
  'INCOME_PROOF',
  'SCHOOL_ID',
  'BONAFIDE',
  'PHOTO',
  ...(studentType === 'DROPPER' ? ['CLASS12_MARKSHEET'] : []),
]

export const getMissingDocuments = (application) =>
  getRequiredDocuments(application).filter((type) => !application.documents.some((d) => d.type === type))

// Why an income proof cannot be accepted, or null.
export function getIncomeProofIssue({ annualIncome, issueDate }, incomeBand, rules, today) {
  if (annualIncome === null || !issueDate) return 'Fill in the details of the income proof'
  if (annualIncome > rules.maxFamilyIncome) return 'The family income is above the limit'

  const previousBand = INCOME_BANDS[INCOME_BANDS.indexOf(incomeBand) - 1]
  const min = previousBand ? INCOME_BAND_MAX[previousBand] : 0
  if (annualIncome < min || annualIncome > INCOME_BAND_MAX[incomeBand]) {
    return 'The income does not match the band in your eligibility answers'
  }

  if (issueDate > today) return 'The issue date can’t be in the future'
  return issueDate <= rules.incomeCertCutoff ? 'The income proof is too old' : null
}

export function getStoryIssue(story, { firstName, lastName }) {
  if (/(?:\d[\s-]?){10}/.test(story)) return 'Don’t include phone numbers in your story'
  const hasFullName =
    firstName && lastName && story.toLowerCase().includes(`${firstName} ${lastName}`.toLowerCase())
  return hasFullName ? 'Don’t include your full name in your story' : null
}

// CBSE converts CGPA to a percentage by multiplying by 9.5.
export const getClass10Pct = ({ board, cgpa, pct }) =>
  board === 'CBSE' && cgpa !== null ? Math.round(cgpa * 95) / 10 : pct

// Changing the exam or state in the eligibility answers can leave an earlier choice behind.
const isBatchValid = ({ batch, targetExam, eligibilityCheck }) =>
  batch?.course.exam === targetExam &&
  batch.course.institute.status === 'APPROVED' &&
  batch.course.institute.address.state === eligibilityCheck.state

const hasSubjects = ({ targetExam, cuetSubjects }) => targetExam !== 'CUET' || Boolean(cuetSubjects?.length)

const isRequestWaiting = ({ instituteRequests, targetExam }) =>
  instituteRequests.some(({ status, exam }) => status === 'PENDING' && exam === targetExam)

// Numbers of the finished steps. Worked out from the data, so it can never disagree with it.
export function getCompletedSteps(application) {
  const { student, consent, education, status } = application
  const isDone = {
    [STEPS.consent]: Boolean(consent),
    [STEPS.about]: Boolean(student.gender && student.address),
    [STEPS.school]:
      Boolean(education) && (application.studentType !== 'DROPPER' || Boolean(education.class12Board)),
    [STEPS.courseFee]:
      (isBatchValid(application) && hasSubjects(application)) || isRequestWaiting(application),
    [STEPS.documents]: getMissingDocuments(application).length === 0,
    [STEPS.story]: Boolean(student.story),
    [REVIEW_STEP]: !['DRAFT', 'EXPIRED'].includes(status),
  }
  return Object.keys(isDone)
    .map(Number)
    .filter((step) => isDone[step])
}

// Everything that stops the application from being submitted: [{ section, message }].
export function getSubmissionIssues(application, rules, today) {
  const { eligibilityCheck, education, documents, incomeBand } = application
  const completed = getCompletedSteps(application)
  const issues = []
  const add = (section, message) => issues.push({ section, message })

  for (const section of ['consent', 'about', 'school', 'story']) {
    if (!completed.includes(STEPS[section])) add(section, 'Not filled in yet')
  }

  if (!isBatchValid(application)) add('courseFee', 'Choose a course at an approved institute')
  else if (!hasSubjects(application)) add('courseFee', 'Choose your CUET subjects')

  for (const type of getMissingDocuments(application)) add('documents', `Missing document: ${type}`)

  const incomeProof = documents.find(({ type }) => type === 'INCOME_PROOF')
  const incomeIssue = incomeProof && getIncomeProofIssue(incomeProof, incomeBand, rules, today)
  if (incomeIssue) add('documents', incomeIssue)

  if (education) {
    const answers = { ...eligibilityCheck, incomeBand, class10Pct: Number(education.class10Pct) }
    // Judged by the academic year the application belongs to, not the one it is checked in.
    const { failedRules } = evaluateEligibility(answers, rules, application.createdAt)
    for (const { message } of failedRules) add('eligibility', message)
  }
  return issues
}

// In paise. A verifier sets the final verified need.
export function getRequestedNeed({ feeComponents }) {
  const total = feeComponents.reduce((sum, { kind, amount }) => sum + (kind === 'COST' ? amount : -amount), 0)
  return Math.max(0, total)
}
