import { Router } from 'express'
import { requireAuth } from '../../middleware/auth.js'
import { validate } from '../../middleware/validate.js'
import { instituteController } from './institute.controller.js'
import { listInstitutesSchema } from './institute.schema.js'

export const instituteRouter = Router()

instituteRouter.use(requireAuth)
instituteRouter.get('/', validate({ query: listInstitutesSchema }), instituteController.list)
instituteRouter.get('/me', instituteController.me)
