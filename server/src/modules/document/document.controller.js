import { getDetailsSchema } from './document.schema.js'
import { documentService } from './document.service.js'

export const documentController = {
  async upload(req, res) {
    const { user, params } = res.locals
    res.status(201).json(await documentService.upload(user, params.type, req.body))
  },

  async saveDetails(req, res) {
    const { user, params } = res.locals
    const details = getDetailsSchema(params.type).parse(req.body)
    res.json(await documentService.saveDetails(user, params.type, details))
  },

  async getUrl(_req, res) {
    const { user, params } = res.locals
    res.json({ url: await documentService.getUrl(user, params.id) })
  },
}
