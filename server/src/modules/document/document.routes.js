import express, { Router } from 'express'
import { MAX_UPLOAD_SIZE } from '../../config/constants.js'
import { requireAuth, requireRole } from '../../middleware/auth.js'
import { validate } from '../../middleware/validate.js'
import { documentController } from './document.controller.js'
import { FILE_TYPES } from './document.rules.js'
import { documentIdSchema, documentTypeSchema } from './document.schema.js'

// Documents of the student's current application.
export const documentRouter = Router()

documentRouter.use(requireAuth, requireRole('STUDENT'))

// The body is the file itself, with its own Content-Type.
documentRouter.post(
  '/:type',
  validate({ params: documentTypeSchema }),
  express.raw({ type: Object.keys(FILE_TYPES), limit: MAX_UPLOAD_SIZE }),
  documentController.upload,
)
documentRouter.put('/:type/details', validate({ params: documentTypeSchema }), documentController.saveDetails)
documentRouter.get('/:id/url', validate({ params: documentIdSchema }), documentController.getUrl)
