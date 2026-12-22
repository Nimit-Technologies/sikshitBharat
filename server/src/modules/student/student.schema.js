import { z } from 'zod'
import { eligibilityAnswersShape, withEligibilityRules } from '../eligibility/eligibility.schema.js'

// Sent once, right after Google sign-up: the eligibility answers the student
// gave before signing up, plus the Terms checkbox from the sign-up screen.
export const saveEligibilitySchema = withEligibilityRules(
  z.object({
    ...eligibilityAnswersShape,
    termsAccepted: z.literal(true, { error: 'You must accept the Terms and Privacy notice' }),
  }),
)

// 10-digit Indian mobile number, without +91.
const mobile = z.string().regex(/^[6-9]\d{9}$/, 'Enter a 10-digit mobile number starting with 6–9')

export const sendPhoneOtpSchema = z.object({ mobile })

export const verifyPhoneOtpSchema = z.object({
  mobile,
  otp: z.string().regex(/^\d{6}$/, 'Enter the 6-digit code'),
})
