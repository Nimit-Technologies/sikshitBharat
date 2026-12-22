import { eligibilityService } from './eligibility.service.js'

export const eligibilityController = {
  // Public: answers the gate before sign-up. Nothing is stored.
  async check(req, res) {
    res.json(await eligibilityService.check(req.body))
  },
}
