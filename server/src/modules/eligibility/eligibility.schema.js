import { z } from 'zod'
import { EXAMS, INCOME_BANDS, INDIAN_STATES, STUDENT_TYPES } from '../../config/constants.js'

// The eligibility questions. Exported as a plain object so other schemas can
// extend it; use withEligibilityRules() to add the cross-field checks.
export const eligibilityAnswersShape = {
  studentType: z.enum(STUDENT_TYPES),
  // Droppers only. "2024 or earlier" is sent as 2024.
  class12PassingYear: z.number().int().min(2000).max(2100).optional(),
  targetExam: z.enum(EXAMS),
  // 0–100, kept to 1 decimal.
  class10Pct: z
    .number()
    .min(0)
    .max(100)
    .transform((v) => Math.round(v * 10) / 10),
  incomeBand: z.enum(INCOME_BANDS),
  state: z.enum(INDIAN_STATES),
}

export function withEligibilityRules(schema) {
  return schema
    .superRefine((v, ctx) => {
      if (v.studentType === 'DROPPER' && v.class12PassingYear === undefined) {
        ctx.addIssue({
          code: 'custom',
          path: ['class12PassingYear'],
          message: 'Class 12 passing year is required for droppers',
        })
      }
    })
    .transform((v) => (v.studentType === 'DROPPER' ? v : { ...v, class12PassingYear: undefined }))
}

export const eligibilityAnswersSchema = withEligibilityRules(z.object(eligibilityAnswersShape))
