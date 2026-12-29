// Navigation of the dashboard. `needsConsent` items open an application step, so they stay locked
// until consent is given.
const mainNavigation = [
  { label: 'Home', path: '/student/home' },
  { label: 'Application', path: '/student/info-requested' },
  { label: 'Profile', path: '/student/about-you', needsConsent: true },
  { label: 'Education', path: '/student/school', needsConsent: true },
  { label: 'Exam and course', path: '/student/change-exam' },
  { label: 'Fee need', path: '/student/course-fee', needsConsent: true },
  { label: 'Documents', path: '/student/documents', needsConsent: true },
  { label: 'Progress', path: '/student/progress' },
  { label: 'Funding', path: '/student/funding' },
]

export const getMainNavigation = (completedSteps, activeLabel) =>
  mainNavigation.map(({ needsConsent, ...item }) => {
    const isDisabled = Boolean(needsConsent) && !completedSteps.includes(1)
    // Until the application is submitted, its page is the list of steps.
    const isDraft = item.label === 'Application' && !completedSteps.includes(7)

    return {
      ...item,
      path: isDraft ? '/student/application' : item.path,
      isActive: item.label === activeLabel,
      isDisabled,
      status: isDisabled ? 'Locked' : undefined,
    }
  })
