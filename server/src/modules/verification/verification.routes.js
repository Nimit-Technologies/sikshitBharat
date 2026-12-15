import { Router } from 'express'
import { requireAuth } from '../../middleware/auth.js'
import { verificationController } from './verification.controller.js'

export const verificationRouter = Router()

verificationRouter.use(requireAuth)
verificationRouter.get('/me', verificationController.me)
