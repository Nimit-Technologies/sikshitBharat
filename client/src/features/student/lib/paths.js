import { hasAnswers } from './eligibility'

// The page that shows where an application stands.
export const getStatusPath = (status) => {
  if (!status || status === 'DRAFT') return '/student/application'
  if (status === 'EXPIRED') return '/student/draft-expired'
  return status === 'REJECTED' ? '/student/not-approved' : '/student/info-requested'
}

// What a student has to finish before starting an application, or null.
export const getStartBlocker = ({ eligibility, mobile }) => {
  if (!hasAnswers(eligibility)) return '/student/edit-answers'
  return mobile ? null : '/student/verify-mobile'
}

// What a student has to finish before opening an application step, or null when the step is open.
export const getStepBlocker = ({ step, status, completedSteps, ...student }) => {
  if (!step) return null
  const startBlocker = getStartBlocker(student)
  if (startBlocker) return startBlocker
  if (!status || status === 'EXPIRED') return getStatusPath(status)
  return step > 1 && !completedSteps.includes(1) ? '/student/application' : null
}

// After saving a step: the next one, or back to the verifier's list while they wait for a fix.
export const getPathAfterSaving = (status, nextPath) =>
  status === 'INFO_REQUESTED' ? '/student/info-requested' : nextPath
