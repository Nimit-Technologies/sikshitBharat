import { fundingService } from './funding.service.js'

export const fundingController = {
  async get(_req, res) {
    res.json(await fundingService.get(res.locals.user))
  },

  async sendThankYou(_req, res) {
    res.json(await fundingService.sendThankYou(res.locals.user, res.locals.params.id))
  },
}
