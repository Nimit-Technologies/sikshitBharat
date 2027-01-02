import { instituteService } from './institute.service.js'

export const instituteController = {
  me(_req, res) {
    res.json({ module: 'institute', user: res.locals.user })
  },

  async list(_req, res) {
    res.json(await instituteService.list(res.locals.query))
  },
}
