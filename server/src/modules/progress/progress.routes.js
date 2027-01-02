import { Router } from 'express'
import { requireAuth, requireRole } from '../../middleware/auth.js'
import { validate } from '../../middleware/validate.js'
import { progressController } from './progress.controller.js'
import { monthSchema, outcomeSchema, progressSchema } from './progress.schema.js'

// Monthly updates and the exam result of the student's current application.
export const progressRouter = Router()

progressRouter.use(requireAuth, requireRole('STUDENT'))

progressRouter.get('/', progressController.get)
progressRouter.post('/outcome', validate({ body: outcomeSchema }), progressController.saveOutcome)
progressRouter.put(
  '/:month',
  validate({ params: monthSchema, body: progressSchema }),
  progressController.saveMonth,
)
