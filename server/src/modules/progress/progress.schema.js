import { z } from 'zod'
import { id, month, optional, percentage, text } from '../../lib/validators.js'

export const monthSchema = z.object({ month })

const tests = z.number().int().min(0).max(1000)

const optionalFields = {
  rank: optional(text(50)),
  mentorRemark: optional(text(500)),
  studentComment: optional(text(500)),
  reportDocumentId: optional(id),
  subjectScores: z.record(z.string(), percentage).default({}),
}

// submit: false saves a draft, which may be half filled in.
export const progressSchema = z.discriminatedUnion('submit', [
  z.object({
    submit: z.literal(true),
    attendancePct: percentage,
    testsTaken: tests,
    avgScorePct: percentage,
    ...optionalFields,
  }),
  z.object({
    submit: z.literal(false),
    attendancePct: optional(percentage),
    testsTaken: optional(tests),
    avgScorePct: optional(percentage),
    ...optionalFields,
  }),
])

export const outcomeSchema = z.discriminatedUnion('attempted', [
  z.object({ attempted: z.literal(false) }),
  z
    .object({
      attempted: z.literal(true),
      scoreOrRank: text(100),
      qualified: z.boolean(),
      collegeAdmitted: optional(text(200)),
      scorecardDocumentId: optional(id),
    })
    .refine((v) => !v.qualified || v.scorecardDocumentId, {
      path: ['scorecardDocumentId'],
      message: 'Upload your scorecard',
    }),
])
