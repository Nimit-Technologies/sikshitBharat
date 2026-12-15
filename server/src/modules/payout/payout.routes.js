import { Router } from 'express'
import { requireAuth } from '../../middleware/auth.js'
import { payoutController } from './payout.controller.js'

export const payoutRouter = Router()

payoutRouter.use(requireAuth)
payoutRouter.get('/me', payoutController.me)
