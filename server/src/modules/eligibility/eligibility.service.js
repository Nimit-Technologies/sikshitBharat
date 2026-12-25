import { prisma } from '../../prisma/client.js'
import { DEFAULT_ELIGIBILITY, EXAM_ELIGIBILITY_DEFAULTS } from '../../config/constants.js'
import { evaluateEligibility } from './eligibility.rules.js'

function pick(row) {
  if (!row) return {}
  return {
    maxFamilyIncome: row.maxFamilyIncome,
    minClass10Pct: Number(row.minClass10Pct),
    maxDropYears: row.maxDropYears,
  }
}

export const eligibilityService = {
  // Rules for an exam: code defaults < default DB row < exam DB row.
  async getRules(exam) {
    const rows = await prisma.eligibilitySetting.findMany({
      where: { OR: [{ exam }, { exam: null }] },
    })
    return {
      ...DEFAULT_ELIGIBILITY,
      ...EXAM_ELIGIBILITY_DEFAULTS[exam],
      ...pick(rows.find((r) => r.exam === null)),
      ...pick(rows.find((r) => r.exam === exam)),
    }
  },

  // Approved institutes with at least one course for the exam in the state.
  countInstitutes(exam, state) {
    return prisma.institute.count({
      where: { status: 'APPROVED', address: { state }, courses: { some: { exam } } },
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
