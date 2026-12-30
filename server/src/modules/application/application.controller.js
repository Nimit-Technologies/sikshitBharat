import { applicationService } from './application.service.js'
import { stepsService } from './steps.service.js'

// Every change answers with the whole application, so the client never has to load it again.
const reply = (action) => async (req, res) => res.json(await action(res.locals.user, req.body))

export const applicationController = {
  get: reply((user) => applicationService.get(user)),
  start: reply((user) => applicationService.start(user)),
  submit: reply((user) => applicationService.submit(user)),
  replyToInfoRequest: reply((user, body) => applicationService.replyToInfoRequest(user, body)),
  requestExamSwitch: reply((user, body) => applicationService.requestExamSwitch(user, body)),

  saveConsent: reply(stepsService.saveConsent),
  saveAbout: reply(stepsService.saveAbout),
  saveSchool: reply(stepsService.saveSchool),
  saveCourseFee: reply(stepsService.saveCourseFee),
  requestInstitute: reply(stepsService.requestInstitute),
  saveStory: reply(stepsService.saveStory),

  async sendGuardianOtp(req, res) {
    await stepsService.sendGuardianOtp(res.locals.user, req.body)
    res.json({ sent: true })
  },
}
