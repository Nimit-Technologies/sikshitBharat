const OFFLINE = 'We couldn’t reach the server. Check your connection and try again.'
const UNKNOWN = 'Something went wrong. Please try again.'

// The text to show for a failed RTK Query request. The server's own messages are written for users.
export const getErrorMessage = (error) => {
  if (['FETCH_ERROR', 'TIMEOUT_ERROR'].includes(error?.status)) return OFFLINE
  if (error?.status === 401) return 'Your session has ended. Please sign in again.'

  const { error: message, details } = error?.data ?? {}
  if (!message || error.status >= 500) return UNKNOWN

  // Validation problems (400), missing parts of the application or failed eligibility rules (422).
  const problems = [Array.isArray(details) ? details : [], details?.issues ?? [], details?.failedRules ?? []]
  const reasons = [...new Set(problems.flat().map((problem) => problem.message))]
  return reasons.length > 0 ? `${message}: ${reasons.join(' ')}` : message
}
