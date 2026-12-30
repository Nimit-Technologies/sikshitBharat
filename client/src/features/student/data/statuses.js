// How each application status is shown to the student.
export const statusBadges = {
  EXPIRED: { tone: 'neutral', label: 'Expired' },
  SUBMITTED: { tone: 'info', label: 'Under verification' },
  INFO_REQUESTED: { tone: 'warning', label: 'Info requested' },
  APPROVED: { tone: 'success', label: 'Verified' },
  REJECTED: { tone: 'danger', label: 'Not approved' },
  LISTED: { tone: 'success', label: 'Listed for sponsors' },
  FUNDED: { tone: 'success', label: 'Funded' },
  ENROLLED: { tone: 'success', label: 'Enrolled' },
  COMPLETED: { tone: 'success', label: 'Completed' },
  DROPPED: { tone: 'danger', label: 'Dropped' },
}

const timeline = [
  { label: 'Submitted', status: 'SUBMITTED' },
  { label: 'Under verification' },
  { label: 'Info requested', status: 'INFO_REQUESTED' },
  { label: 'Verified', status: 'APPROVED' },
  { label: 'Listed for sponsors', status: 'LISTED' },
  { label: 'Partly funded / Fully funded', status: 'FUNDED' },
  { label: 'Enrolled', status: 'ENROLLED' },
]

// The steps after submitting: [{ label, date, state }], where state is 'done', 'current' or undefined.
export const getTimeline = ({ status, statusHistory }) => {
  const reachedOn = (step) => statusHistory.findLast(({ toStatus }) => toStatus === step)?.createdAt
  // A submitted application is with the verifier.
  const current = status === 'SUBMITTED' ? 1 : timeline.findIndex((step) => step.status === status)

  return timeline
    .map(({ label, status: step }, index) => {
      const date = step && reachedOn(step)
      if (index === current) return { label, date, state: 'current' }
      return { label, date, state: date || index < current || status === 'COMPLETED' ? 'done' : undefined }
    })
    .filter(({ label, date }) => label !== 'Info requested' || date)
}
