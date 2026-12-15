import { Resend } from 'resend'
import { env, requireEnv } from '../../config/env.js'

let client = null

export function resend() {
  if (!client) client = new Resend(requireEnv('RESEND_API_KEY').RESEND_API_KEY)
  return client
}

export async function sendEmail(to, subject, html) {
  const { data, error } = await resend().emails.send({ from: env.EMAIL_FROM, to, subject, html })
  if (error) throw new Error(`Resend: ${error.message}`)
  return data
}
