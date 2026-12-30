import { z } from 'zod'
import { CUET_SUBJECTS, INDIAN_STATES } from '../../config/constants.js'
import {
  dateOnly,
  id,
  lastFourDigits,
  mobile,
  month,
  optional,
  otp,
  paise,
  percentage,
  text,
} from '../../lib/validators.js'

const BOARDS = ['CBSE', 'ICSE', 'STATE_BOARD', 'OTHER']

export const guardianOtpSchema = z.object({ mobile })

// Which of the last four fields are needed depends on the age and the guardian's number
// (getConsentBlocker in application.rules.js).
export const consentSchema = z.object({
  dob: dateOnly.refine((date) => date < new Date(), 'Must be in the past'),
  guardian: z.object({
    firstName: text(60),
    lastName: text(60),
    relationship: z.enum(['MOTHER', 'FATHER', 'LEGAL_GUARDIAN', 'GRANDPARENT', 'SIBLING', 'OTHER']),
    mobile,
  }),
  photoConsent: z.boolean(),
  selfConsent: z.boolean().optional(),
  typedName: text(121).optional(),
  declaration: z.boolean().optional(),
  otp: otp.optional(),
})

export const aboutSchema = z.object({
  firstName: text(60),
  middleName: optional(text(60)),
  lastName: text(60),
  gender: z.enum(['MALE', 'FEMALE', 'OTHER']),
  casteCategory: optional(z.enum(['GENERAL', 'OBC', 'SC', 'ST', 'EWS'])),
  alternateMobile: optional(mobile),
  address: z.object({
    line1: text(200),
    line2: optional(text(200)),
    landmark: optional(text(100)),
    city: text(100),
    district: text(100),
    pin: z.string().regex(/^[1-9]\d{5}$/, 'Enter a 6-digit PIN code'),
  }),
  guardian: z.object({
    email: optional(z.email()),
    occupation: optional(text(100)),
    aadhaarLast4: optional(lastFourDigits),
  }),
})

export const schoolSchema = z.object({
  schoolName: text(200),
  schoolBoard: z.enum(BOARDS),
  medium: z.enum(['HINDI', 'ENGLISH', 'OTHER']),
  schoolType: z.enum(['GOVERNMENT', 'PRIVATE', 'AIDED']),
  affiliationNo: optional(text(50)),
  currentRollNo: optional(text(50)),
  teacherName: optional(text(100)),
  teacherPhone: optional(mobile),
  address: z.object({ city: text(100), district: text(100), state: z.enum(INDIAN_STATES) }),
  class10: z.object({
    board: z.enum(BOARDS),
    rollNo: text(50),
    pct: optional(percentage),
    cgpa: optional(z.number().min(0).max(10).multipleOf(0.1)),
    passedOn: month,
  }),
  // Droppers only.
  class12: z.object({ board: z.enum(BOARDS), rollNo: text(50), pct: percentage, passedOn: month }).optional(),
})

export const courseFeeSchema = z.object({
  batchId: id,
  cuetSubjects: z
    .array(z.enum(CUET_SUBJECTS))
    .transform((subjects) => [...new Set(subjects)])
    .default([]),
  costs: z
    .array(
      z.object({
        component: z.enum(['BOOKS', 'TEST_SERIES', 'OTHER']),
        amount: paise,
        proofDocumentId: id,
      }),
    )
    .max(20)
    .default([]),
  deductions: z
    .array(
      z.discriminatedUnion('deductionType', [
        z.object({
          deductionType: z.enum(['DISCOUNT', 'OTHER_SCHOLARSHIP', 'FAMILY_CONTRIBUTION']),
          amount: paise,
        }),
        z.object({ deductionType: z.literal('OTHER'), label: text(100), amount: paise }),
      ]),
    )
    .max(20)
    .default([]),
})

export const instituteRequestSchema = z.object({
  name: text(200),
  city: text(100),
  district: text(100),
  // May be a landline.
  contactPhone: z.string().regex(/^\+?[\d\s-]{8,15}$/, 'Enter a phone number'),
  contactPerson: optional(text(100)),
  courseName: text(200),
  courseFee: paise,
  instalments: z.number().int().min(1).max(4),
  proofDocumentId: id,
})

export const storySchema = z.object({ story: z.string().trim().min(100).max(500) })

export const submitSchema = z.object({
  truthConfirmed: z.literal(true, { error: 'Confirm that all information is true' }),
})

export const replySchema = z.object({ reply: text(1000) })

export const examSwitchSchema = z.object({ batchId: id, reason: text(500) })
