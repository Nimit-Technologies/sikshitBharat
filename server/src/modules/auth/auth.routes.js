import express, { Router } from 'express'
import { verifyWebhook } from '@clerk/express/webhooks'
import { env } from '../../config/env.js'
import { HttpError } from '../../middleware/error.js'
import { authService } from './auth.service.js'

// Mounted before express.json(): Clerk signs the raw request body.
export const authWebhookRouter = Router()

authWebhookRouter.post('/clerk', express.raw({ type: 'application/json' }), async (req, res) => {
  let evt
  try {
    evt = await verifyWebhook(req, { signingSecret: env.CLERK_WEBHOOK_SIGNING_SECRET })
  } catch {
    throw new HttpError(400, 'Invalid webhook signature')
  }

  switch (evt.type) {
    case 'user.created':
    case 'user.updated':
      await authService.upsertFromClerk(evt.data)
      break
    case 'user.deleted':
      if (evt.data.id) await authService.deleteByClerkId(evt.data.id)
      break
  }
  res.json({ received: true })
})
