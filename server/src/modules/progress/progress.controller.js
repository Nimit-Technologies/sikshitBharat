import { progressService } from './progress.service.js'

export const progressController = {
  async get(_req, res) {
    res.json(await progressService.get(res.locals.user))
  },

  async saveMonth(req, res) {
    const { user, params } = res.locals
    res.json(await progressService.saveMonth(user, params.month, req.body))
  },

  async saveOutcome(req, res) {
    res.status(201).json(await progressService.saveOutcome(res.locals.user, req.body))
  },
}
