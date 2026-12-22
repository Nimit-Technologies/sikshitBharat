import { Router } from 'express'
import { requireAuth, requireRole } from '../../middleware/auth.js'
import { validate } from '../../middleware/validate.js'
import { studentController } from './student.controller.js'
import { saveEligibilitySchema, sendPhoneOtpSchema, verifyPhoneOtpSchema } from './student.schema.js'

export const studentRouter = Router()

studentRouter.use(requireAuth)

studentRouter.get('/me', studentController.me)

// Right after sign-up; this is what makes the user a STUDENT.
studentRouter.post(
  '/eligibility',
  validate({ body: saveEligibilitySchema }),
  studentController.saveEligibility,
)

studentRouter.post(
  '/phone/otp',
  requireRole('STUDENT'),
  validate({ body: sendPhoneOtpSchema }),
  studentController.sendPhoneOtp,
)
studentRouter.post(
  '/phone/verify',
  requireRole('STUDENT'),
  validate({ body: verifyPhoneOtpSchema }),
  studentController.verifyPhoneOtp,
)

studentRouter.post('/waitlist', requireRole('STUDENT'), studentController.joinWaitlist)
