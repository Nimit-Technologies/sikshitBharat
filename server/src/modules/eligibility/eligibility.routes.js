import { Router } from 'express'
import { validate } from '../../middleware/validate.js'
import { eligibilityController } from './eligibility.controller.js'
import { eligibilityAnswersSchema } from './eligibility.schema.js'

// Public (no sign-in): the eligibility gate runs before the student has an account.
export const eligibilityRouter = Router()

eligibilityRouter.post('/check', validate({ body: eligibilityAnswersSchema }), eligibilityController.check)
