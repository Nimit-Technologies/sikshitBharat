import crypto from 'node:crypto'
import Razorpay from 'razorpay'
import { requireEnv } from '../../config/env.js'

let client = null

export function razorpay() {
  if (!client) {
    const { RAZORPAY_KEY_ID, RAZORPAY_KEY_SECRET } = requireEnv('RAZORPAY_KEY_ID', 'RAZORPAY_KEY_SECRET')
    client = new Razorpay({ key_id: RAZORPAY_KEY_ID, key_secret: RAZORPAY_KEY_SECRET })
  }
  return client
}

function safeEqual(a, b) {
  const ab = Buffer.from(a)
  const bb = Buffer.from(b)
  return ab.length === bb.length && crypto.timingSafeEqual(ab, bb)
}

// Checks the signature Razorpay Checkout returns after a successful payment.
export function verifyPaymentSignature(orderId, paymentId, signature) {
  const { RAZORPAY_KEY_SECRET } = requireEnv('RAZORPAY_KEY_SECRET')
  const expected = crypto
    .createHmac('sha256', RAZORPAY_KEY_SECRET)
    .update(`${orderId}|${paymentId}`)
    .digest('hex')
  return safeEqual(expected, signature)
}

// Checks the X-Razorpay-Signature header on webhooks (pass the raw body).
export function verifyWebhookSignature(rawBody, signature) {
  const { RAZORPAY_WEBHOOK_SECRET } = requireEnv('RAZORPAY_WEBHOOK_SECRET')
  const expected = crypto.createHmac('sha256', RAZORPAY_WEBHOOK_SECRET).update(rawBody).digest('hex')
  return safeEqual(expected, signature)
}
