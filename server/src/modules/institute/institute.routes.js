import { Router } from 'express'
import { requireAuth } from '../../middleware/auth.js'
import { instituteController } from './institute.controller.js'

export const instituteRouter = Router()

instituteRouter.use(requireAuth)
instituteRouter.get('/me', instituteController.me)
