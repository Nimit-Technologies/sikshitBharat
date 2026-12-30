import { hasAnswers } from './eligibility'

// Where a student continues after signing in: the first time (once the mobile is verified), and later.
export const getSignUpPath = ({ isWaitlisted }) =>
  isWaitlisted ? '/student/waitlist' : '/student/application'

export const getSignInPath = ({ isWaitlisted }) => (isWaitlisted ? '/student/waitlist' : '/student/home')

// What a student has to finish before opening an application step, or null when the step is open.
// Every step needs the eligibility answers and a verified mobile; steps 2–7 also need consent.
export const getStepBlocker = ({ step, eligibility, mobile, completedSteps }) => {
  if (!step) return null
  if (!hasAnswers(eligibility)) return '/student/edit-answers'
  if (!mobile) return '/student/verify-mobile'
  return step > 1 && !completedSteps.includes(1) ? '/student/application' : null
}
