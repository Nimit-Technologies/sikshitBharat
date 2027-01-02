import { z } from 'zod'
import { EXAMS, INDIAN_STATES } from '../../config/constants.js'

export const listInstitutesSchema = z.object({
  exam: z.enum(EXAMS),
  state: z.enum(INDIAN_STATES),
  search: z.string().trim().max(100).optional(),
})
