import { Router } from 'express'
import { requireAuth } from '../../middleware/auth.js'
import { donorController } from './donor.controller.js'

export const donorRouter = Router()

donorRouter.use(requireAuth)
donorRouter.get('/me', donorController.me)
