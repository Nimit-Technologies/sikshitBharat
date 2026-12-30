import { z } from 'zod'
import { mobile, otp } from '../../lib/validators.js'
import { eligibilityAnswersShape, withEligibilityRules } from '../eligibility/eligibility.schema.js'

// Sent once, right after Google sign-up: the eligibility answers the student
// gave before signing up, plus the Terms checkbox from the sign-up screen.
export const saveEligibilitySchema = withEligibilityRules(
  z.object({
    ...eligibilityAnswersShape,
    termsAccepted: z.literal(true, { error: 'You must accept the Terms and Privacy notice' }),
  }),
)

export const sendPhoneOtpSchema = z.object({ mobile })

export const verifyPhoneOtpSchema = z.object({ mobile, otp })
