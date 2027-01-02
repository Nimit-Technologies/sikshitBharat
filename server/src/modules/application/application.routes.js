import { Router } from 'express'
import { requireAuth, requireRole } from '../../middleware/auth.js'
import { validate } from '../../middleware/validate.js'
import { applicationController as controller } from './application.controller.js'
import {
  aboutSchema,
  consentSchema,
  courseFeeSchema,
  examSwitchSchema,
  guardianOtpSchema,
  instituteRequestSchema,
  replySchema,
  schoolSchema,
  storySchema,
  submitSchema,
} from './application.schema.js'

// "current" is the student's latest application; there is at most one per academic year.
export const applicationRouter = Router()

applicationRouter.use(requireAuth, requireRole('STUDENT'))

applicationRouter.post('/', controller.start)
applicationRouter.get('/current', controller.get)

const body = (schema) => validate({ body: schema })

// Steps 1–7
applicationRouter.post('/current/consent/otp', body(guardianOtpSchema), controller.sendGuardianOtp)
applicationRouter.put('/current/consent', body(consentSchema), controller.saveConsent)
applicationRouter.put('/current/about', body(aboutSchema), controller.saveAbout)
applicationRouter.put('/current/school', body(schoolSchema), controller.saveSchool)
applicationRouter.put('/current/course-fee', body(courseFeeSchema), controller.saveCourseFee)
applicationRouter.put('/current/institute-request', body(instituteRequestSchema), controller.requestInstitute)
applicationRouter.put('/current/story', body(storySchema), controller.saveStory)
applicationRouter.post('/current/submit', body(submitSchema), controller.submit)

// After submitting
applicationRouter.post('/current/info-reply', body(replySchema), controller.replyToInfoRequest)
applicationRouter.post('/current/exam-switch', body(examSwitchSchema), controller.requestExamSwitch)
