import { z } from 'zod'
import { dateOnly, id, lastFourDigits, paise, text } from '../../lib/validators.js'
import { UPLOADS } from './document.rules.js'

export const documentTypeSchema = z.object({ type: z.enum(Object.keys(UPLOADS)) })
export const documentIdSchema = z.object({ id })

const certificateSchema = z.object({ certificateNo: text(100) })

const DETAILS = {
  AADHAAR_MASKED: z.object({ aadhaarLast4: lastFourDigits }),
  INCOME_PROOF: z.object({
    incomeProofType: z.enum(['INCOME_CERTIFICATE', 'SALARY_SLIP', 'ITR']),
    // Certificate number, employer name or acknowledgement number, by proof type.
    certificateNo: text(100),
    annualIncome: paise,
    issueDate: dateOnly,
  }),
}

// Which details a document has depends on its type.
export const getDetailsSchema = (type) => DETAILS[type] ?? certificateSchema
