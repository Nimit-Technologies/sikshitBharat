import {
  boardCodes,
  casteCodes,
  classCodes,
  costCodes,
  deductionCodes,
  genderCodes,
  incomeBandCodes,
  incomeProofCodes,
  mediumCodes,
  photoChoices,
  relationshipCodes,
  schoolTypeCodes,
} from '@/features/student/data/options'
import { emptyAnswers } from '@/features/student/data/emptyAnswers'
import { mobileDigits } from '@/shared/lib/mobile'
import {
  formatShortMonth,
  fromIsoDate,
  getAcademicYear,
  toIsoDate,
  toIsoMonth,
  toNumber,
  toPaise,
} from './format'

// Translates between the API (codes, paise, ISO dates) and the forms (labels, rupees, DD/MM/YYYY).
// Only this file knows both.

const toLabel = (codes, code) => Object.keys(codes).find((label) => codes[label] === code) ?? ''
const toOptionalNumber = (value) => (value === '' ? null : Number(value))
const toText = (value) => (value === null || value === undefined ? '' : String(Number(value)))
const toMobile = (phone) => (phone ? mobileDigits(phone) : '')

// --- From the API

const toAnswers = (check) =>
  check
    ? {
        studentClass: toLabel(classCodes, check.studentType),
        passingYear:
          check.class12PassingYear && check.class12PassingYear <= 2024
            ? '2024 or earlier'
            : String(check.class12PassingYear ?? ''),
        exam: check.targetExam,
        class10: toText(check.class10Pct),
        income: toLabel(incomeBandCodes, check.incomeBand),
        state: check.state,
      }
    : emptyAnswers

const toConsent = (consent, profile) => {
  const guardian = profile?.guardian
  return {
    dateOfBirth: fromIsoDate(profile?.dob),
    guardianFirstName: guardian?.firstName ?? '',
    guardianLastName: guardian?.lastName ?? '',
    relationship: toLabel(relationshipCodes, guardian?.relationship),
    guardianMobile: toMobile(guardian?.mobile),
    photo: consent ? photoChoices[consent.photoConsent ? 0 : 1] : '',
    method: consent && (consent.type === 'SELF' ? 'Given by student' : 'OTP verified'),
    approvedOn: consent?.acceptedAt,
  }
}

const toAbout = (profile, account) => ({
  // The name of the Google account, until step 2 is filled in.
  firstName: profile?.firstName ?? account.firstName,
  lastName: profile?.lastName ?? account.lastName,
  middleName: profile?.middleName ?? '',
  gender: toLabel(genderCodes, profile?.gender),
  caste: toLabel(casteCodes, profile?.casteCategory),
  alternateMobile: toMobile(profile?.alternateMobile),
  addressLine1: profile?.address?.line1 ?? '',
  addressLine2: profile?.address?.line2 ?? '',
  landmark: profile?.address?.landmark ?? '',
  district: profile?.address?.district ?? '',
  city: profile?.address?.city ?? '',
  pinCode: profile?.address?.pin ?? '',
  guardianEmail: profile?.guardian?.email ?? '',
  guardianOccupation: profile?.guardian?.occupation ?? '',
  guardianAadhaar: profile?.guardian?.aadhaarLast4 ?? '',
})

const toSchool = (education, answers) => ({
  class10: education ? toText(education.class10Pct) : answers.class10,
  class10Board: toLabel(boardCodes, education?.class10Board),
  class10Roll: education?.class10RollNo ?? '',
  class10Cgpa: toText(education?.class10Cgpa),
  class10Passed: formatShortMonth(education?.class10PassedOn),
  class12Board: toLabel(boardCodes, education?.class12Board),
  class12Roll: education?.class12RollNo ?? '',
  class12Percentage: toText(education?.class12Pct),
  class12Passed: formatShortMonth(education?.class12PassedOn),
  name: education?.schoolName ?? '',
  state: education?.schoolAddress?.state ?? answers.state,
  district: education?.schoolAddress?.district ?? '',
  city: education?.schoolAddress?.city ?? '',
  board: toLabel(boardCodes, education?.schoolBoard),
  medium: toLabel(mediumCodes, education?.medium),
  type: toLabel(schoolTypeCodes, education?.schoolType),
  affiliation: education?.affiliationNo ?? '',
  roll: education?.currentRollNo ?? '',
  teacherName: education?.teacherName ?? '',
  teacherPhone: toMobile(education?.teacherPhone),
})

const toRupees = ({ amount }) => String(amount / 100)

const toCourseFee = (application) => {
  const fees = application?.feeComponents ?? []
  const costs = fees
    .filter(({ kind, component }) => kind === 'COST' && component !== 'COURSE_FEE')
    .map((fee) => ({
      type: toLabel(costCodes, fee.component),
      amount: toRupees(fee),
      proof: fee.proofDocumentId ?? '',
    }))
  const fixed = Object.entries(deductionCodes).map(([label, code]) => {
    const saved = fees.find(({ deductionType }) => deductionType === code)
    return { label, amount: saved ? toRupees(saved) : '' }
  })
  const custom = fees
    .filter(({ deductionType }) => deductionType === 'OTHER')
    .map((fee) => ({ label: fee.label, amount: toRupees(fee), isCustom: true }))
  const withIds = (rows) => rows.map((row, index) => ({ id: index + 1, ...row }))

  return {
    cuetSubjects: application?.cuetSubjects ?? [],
    courseId: application?.batch?.courseId ?? '',
    batchId: application?.batchId ?? '',
    costs: withIds(costs.length > 0 ? costs : [{ type: '', amount: '', proof: '' }]),
    deductions: withIds([...fixed, ...custom]),
    requestedInstitute: application?.instituteRequests.find(({ status }) => status === 'PENDING')?.name ?? '',
  }
}

// The verifier's open request, if any.
export const getInfoRequest = (application) => application?.infoRequests.find(({ repliedAt }) => !repliedAt)

// Everything the student screens show, from GET /students/me and GET /applications/current.
// `application` is the API's own record, or null before the first draft.
export const toStudent = ({ me, application, account }) => {
  const status = application?.status
  // Once submitted, an application keeps the answers it was made with; a changed exam is its own.
  const isSubmitted = Boolean(application) && !['DRAFT', 'EXPIRED'].includes(status)
  const eligibility = isSubmitted
    ? { ...toAnswers(application.eligibilityCheck), exam: application.targetExam }
    : toAnswers(me.eligibility)
  const profile = application?.student
  const requestedItems = getInfoRequest(application)?.items ?? []

  return {
    application,
    status,
    isSubmitted,
    academicYear: application?.academicYear ?? getAcademicYear(),
    completedSteps: application?.completedSteps ?? [],
    mobile: toMobile(me.user.phone),
    email: account.email,
    isWaitlisted: me.waitlist.some(
      ({ exam, state, notifiedAt }) =>
        !notifiedAt && exam === eligibility.exam && state === eligibility.state,
    ),
    eligibility,
    consent: toConsent(application?.consent, profile),
    about: toAbout(profile, account),
    school: toSchool(application?.education, eligibility),
    courseFee: toCourseFee(application),
    story: profile?.story ?? '',
    // The same rule as the server's: the item is a section name or a document type.
    canEdit: (item) => status === 'DRAFT' || (status === 'INFO_REQUESTED' && requestedItems.includes(item)),
  }
}

// --- To the API

export const fromAnswers = ({ studentClass, passingYear, exam, class10, income, state }) => ({
  studentType: classCodes[studentClass],
  ...(studentClass === 'Dropper' && { class12PassingYear: Number.parseInt(passingYear, 10) }),
  targetExam: exam,
  class10Pct: Number(class10),
  incomeBand: incomeBandCodes[income],
  state,
})

export const fromConsent = (values) => ({
  dob: toIsoDate(values.dateOfBirth),
  guardian: {
    firstName: values.guardianFirstName,
    lastName: values.guardianLastName,
    relationship: relationshipCodes[values.relationship],
    mobile: mobileDigits(values.guardianMobile),
  },
  photoConsent: values.photo === photoChoices[0],
})

export const fromAbout = (values) => ({
  firstName: values.firstName,
  middleName: values.middleName,
  lastName: values.lastName,
  gender: genderCodes[values.gender],
  casteCategory: casteCodes[values.caste] ?? null,
  alternateMobile: values.alternateMobile && mobileDigits(values.alternateMobile),
  address: {
    line1: values.addressLine1,
    line2: values.addressLine2,
    landmark: values.landmark,
    city: values.city,
    district: values.district,
    pin: values.pinCode,
  },
  guardian: {
    email: values.guardianEmail,
    occupation: values.guardianOccupation,
    aadhaarLast4: values.guardianAadhaar,
  },
})

export const fromSchool = (values, isDropper) => ({
  schoolName: values.name,
  schoolBoard: boardCodes[values.board],
  medium: mediumCodes[values.medium],
  schoolType: schoolTypeCodes[values.type],
  affiliationNo: values.affiliation,
  currentRollNo: values.roll,
  teacherName: values.teacherName,
  teacherPhone: values.teacherPhone && mobileDigits(values.teacherPhone),
  address: { city: values.city, district: values.district, state: values.state },
  class10: {
    board: boardCodes[values.class10Board],
    rollNo: values.class10Roll,
    pct: toOptionalNumber(values.class10),
    cgpa: toOptionalNumber(values.class10Cgpa),
    passedOn: toIsoMonth(values.class10Passed),
  },
  ...(isDropper && {
    class12: {
      board: boardCodes[values.class12Board],
      rollNo: values.class12Roll,
      pct: Number(values.class12Percentage),
      passedOn: toIsoMonth(values.class12Passed),
    },
  }),
})

const hasAmount = ({ amount }) => toNumber(amount) > 0

export const fromCourseFee = ({ batchId, cuetSubjects, costs, deductions }) => ({
  batchId,
  cuetSubjects,
  costs: costs.filter(hasAmount).map(({ type, amount, proof }) => ({
    component: costCodes[type],
    amount: toPaise(amount),
    proofDocumentId: proof,
  })),
  deductions: deductions.filter(hasAmount).map(({ label, amount, isCustom }) => ({
    ...(isCustom ? { deductionType: 'OTHER', label } : { deductionType: deductionCodes[label] }),
    amount: toPaise(amount),
  })),
})

export const fromInstituteRequest = (values) => ({
  name: values.instituteName,
  city: values.city,
  district: values.district,
  contactPhone: values.phone,
  contactPerson: values.contactPerson,
  courseName: values.courseName,
  courseFee: toPaise(values.courseFee),
  instalments: Number(values.instalments),
})

export const toIncomeProof = (document) => ({
  type: toLabel(incomeProofCodes, document?.incomeProofType) || 'Income certificate',
  number: document?.certificateNo ?? '',
  amount: document?.annualIncome ? toRupees({ amount: document.annualIncome }) : '',
  issueDate: fromIsoDate(document?.issueDate),
})

export const fromIncomeProof = ({ type, number, amount, issueDate }) => ({
  incomeProofType: incomeProofCodes[type],
  certificateNo: number,
  annualIncome: toPaise(amount),
  issueDate: toIsoDate(issueDate),
})

export const toMonthlyUpdate = (entry, subjects) => ({
  scores: Object.fromEntries(subjects.map((subject) => [subject, toText(entry?.subjectScores[subject])])),
  attendance: toText(entry?.attendancePct),
  tests: toText(entry?.testsTaken),
  averageScore: toText(entry?.avgScorePct),
  rank: entry?.rank ?? '',
  remark: entry?.mentorRemark ?? '',
  comment: entry?.studentComment ?? '',
  report: entry?.reportDocumentId ?? '',
})

export const fromMonthlyUpdate = (values) => ({
  attendancePct: toOptionalNumber(values.attendance),
  testsTaken: toOptionalNumber(values.tests),
  avgScorePct: toOptionalNumber(values.averageScore),
  rank: values.rank,
  mentorRemark: values.remark,
  studentComment: values.comment,
  reportDocumentId: values.report,
  subjectScores: Object.fromEntries(
    Object.entries(values.scores)
      .filter(([, score]) => score !== '')
      .map(([subject, score]) => [subject, Number(score)]),
  ),
})

export const fromExamResult = ({ tookExam, score, qualified, college }, scorecardDocumentId) =>
  tookExam === 'Yes'
    ? {
        attempted: true,
        scoreOrRank: score,
        qualified: qualified === 'Yes',
        collegeAdmitted: college,
        scorecardDocumentId,
      }
    : { attempted: false }
