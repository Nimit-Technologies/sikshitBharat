import { studentService } from './student.service.js'

export const studentController = {
  async me(_req, res) {
    res.json(await studentService.getMe(res.locals.user))
  },

  async saveEligibility(req, res) {
    res.status(201).json(await studentService.saveEligibility(res.locals.user, req.body))
  },

  async sendPhoneOtp(req, res) {
    await studentService.sendPhoneOtp(res.locals.user, req.body.mobile)
    res.json({ sent: true })
  },

  async verifyPhoneOtp(req, res) {
    await studentService.verifyPhoneOtp(res.locals.user, req.body.mobile, req.body.otp)
    res.json({ verified: true })
  },

  async joinWaitlist(_req, res) {
    res.status(201).json(await studentService.joinWaitlist(res.locals.user))
  },
}
