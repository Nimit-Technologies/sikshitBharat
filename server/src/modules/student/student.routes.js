import { Router } from 'express'
import { requireAuth } from '../../middleware/auth.js'
import { studentController } from './student.controller.js'

export const studentRouter = Router()

studentRouter.use(requireAuth)
studentRouter.get('/me', studentController.me)
