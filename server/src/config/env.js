import 'dotenv/config'
import { z } from 'zod'

// Core settings are required at boot. Integration keys are optional so the
// server can start before every provider is configured; each integration
// checks for its own keys when first used (see requireEnv).
const schema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  PORT: z.coerce.number().default(5000),
  // One or more web app origins, comma-separated. Used for CORS and Clerk.
  CLIENT_URL: z
    .string()
    .default('http://localhost:5173')
    .transform((v) =>
      v
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
    )
    .pipe(z.array(z.url()).min(1)),
  DATABASE_URL: z.string().min(1),

  CLERK_PUBLISHABLE_KEY: z.string().min(1),
  CLERK_SECRET_KEY: z.string().min(1),
  CLERK_WEBHOOK_SIGNING_SECRET: z.string().optional(),

  RAZORPAY_KEY_ID: z.string().optional(),
  RAZORPAY_KEY_SECRET: z.string().optional(),
  RAZORPAY_WEBHOOK_SECRET: z.string().optional(),

  SETU_BASE_URL: z.url().default('https://dg-sandbox.setu.co'),
  SETU_CLIENT_ID: z.string().optional(),
  SETU_CLIENT_SECRET: z.string().optional(),
  SETU_PRODUCT_INSTANCE_ID: z.string().optional(),

  RESEND_API_KEY: z.string().optional(),
  EMAIL_FROM: z.string().default('Sikshit Bharat <noreply@example.com>'),

  MSG91_AUTH_KEY: z.string().optional(),
  MSG91_OTP_TEMPLATE_ID: z.string().optional(),

  R2_ACCOUNT_ID: z.string().optional(),
  R2_ACCESS_KEY_ID: z.string().optional(),
  R2_SECRET_ACCESS_KEY: z.string().optional(),
  R2_BUCKET_PUBLIC: z.string().optional(),
  R2_BUCKET_PRIVATE: z.string().optional(),
  CF_IMAGES_API_TOKEN: z.string().optional(),
})

const parsed = schema.safeParse(process.env)
if (!parsed.success) {
  console.error(`Invalid environment variables:\n${z.prettifyError(parsed.error)}`)
  process.exit(1)
}

export const env = parsed.data

// Returns the named env values, throwing if any of them is missing.
export function requireEnv(...keys) {
  const missing = keys.filter((k) => !env[k])
  if (missing.length) throw new Error(`Missing env: ${missing.join(', ')}`)
  return Object.fromEntries(keys.map((k) => [k, env[k]]))
}
