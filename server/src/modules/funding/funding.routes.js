import { Router } from 'express'
import { z } from 'zod'
import { id } from '../../lib/validators.js'
import { requireAuth, requireRole } from '../../middleware/auth.js'
import { validate } from '../../middleware/validate.js'
import { fundingController } from './funding.controller.js'

// Money received for the student's current application.
export const fundingRouter = Router()

fundingRouter.use(requireAuth, requireRole('STUDENT'))

fundingRouter.get('/', fundingController.get)
fundingRouter.post(
  '/thank-you-notes/:id/send',
  validate({ params: z.object({ id }) }),
  fundingController.sendThankYou,
)
