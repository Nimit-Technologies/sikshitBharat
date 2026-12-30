import { z } from 'zod'

// Field schemas shared by every module.

// 10-digit Indian mobile number, without +91.
export const mobile = z.string().regex(/^[6-9]\d{9}$/, 'Enter a 10-digit mobile number starting with 6–9')

export const otp = z.string().regex(/^\d{6}$/, 'Enter the 6-digit code')

export const id = z.string().min(1).max(50)

export const text = (max) => z.string().trim().min(1, 'Required').max(max)

// Missing, null and blank all become null, so saving again can clear the field.
export const optional = (schema) =>
  z.preprocess((v) => (typeof v === 'string' && !v.trim() ? null : (v ?? null)), schema.nullable())

export const lastFourDigits = z.string().regex(/^\d{4}$/, 'Enter only the last 4 digits')

// 0–100, kept to 1 decimal.
export const percentage = z
  .number()
  .min(0)
  .max(100)
  .transform((v) => Math.round(v * 10) / 10)

// Money in paise, up to ₹1 crore.
export const paise = z
  .number()
  .int()
  .positive()
  .max(1_00_00_000 * 100)

// "2009-03-12" → Date
export const dateOnly = z.iso.date().transform((v) => new Date(v))

// "2027-04" → Date, the first day of the month
export const month = z
  .string()
  .regex(/^20\d{2}-(0[1-9]|1[0-2])$/, 'Use YYYY-MM')
  .transform((v) => new Date(`${v}-01`))
