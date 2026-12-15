import { Router } from 'express'
import { requireAuth } from '../../middleware/auth.js'
import { donationController } from './donation.controller.js'

export const donationRouter = Router()

donationRouter.use(requireAuth)
donationRouter.get('/me', donationController.me)
