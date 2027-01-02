import { prisma } from '../../prisma/client.js'
import {
  ACADEMIC_YEAR_START_MONTH,
  DEFAULT_ELIGIBILITY,
  EXAM_ELIGIBILITY_DEFAULTS,
} from '../../config/constants.js'
import { openBatches } from '../institute/institute.rules.js'
import { academicStartYear, evaluateEligibility } from './eligibility.rules.js'

function pick(row) {
  if (!row) return {}
  return {
    maxFamilyIncome: row.maxFamilyIncome,
    minClass10Pct: Number(row.minClass10Pct),
    maxDropYears: row.maxDropYears,
    ...(row.incomeCertCutoff && { incomeCertCutoff: row.incomeCertCutoff }),
  }
}

export const eligibilityService = {
  findLatest(userId) {
    return prisma.eligibilityCheck.findFirst({ where: { userId }, orderBy: { createdAt: 'desc' } })
  },

  // Rules for an exam: code defaults < default DB row < exam DB row.
  // `now` picks the academic year: an income proof must be issued after it started, unless admin set a date.
  async getRules(exam, now = new Date()) {
    const rows = await prisma.eligibilitySetting.findMany({
      where: { OR: [{ exam }, { exam: null }] },
    })
    return {
      ...DEFAULT_ELIGIBILITY,
      incomeCertCutoff: new Date(Date.UTC(academicStartYear(now), ACADEMIC_YEAR_START_MONTH, 1)),
      ...EXAM_ELIGIBILITY_DEFAULTS[exam],
      ...pick(rows.find((r) => r.exam === null)),
      ...pick(rows.find((r) => r.exam === exam)),
    }
  },

  // Approved institutes in the state with a course for the exam that can still be joined.
  countInstitutes(exam, state) {
    return prisma.institute.count({
      where: {
        status: 'APPROVED',
        address: { state },
        courses: { some: { exam, batches: { some: openBatches() } } },
      },
    })
  },

  // Full check: rules + institute availability. Saves nothing.
  async check(answers) {
    const [rules, institutesAvailable] = await Promise.all([
      this.getRules(answers.targetExam),
      this.countInstitutes(answers.targetExam, answers.state),
    ])
    const { eligible, failedRules } = evaluateEligibility(answers, rules)
    return { eligible, failedRules, institutesAvailable, rules }
  },
}
