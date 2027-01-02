import { getStatusPath } from '@/features/student/lib/paths'

// Navigation of the dashboard. `needsConsent` items open an application step, so they stay locked
// until consent is given.
const mainNavigation = [
  { label: 'Home', path: '/student/home' },
  { label: 'Application' },
  { label: 'Profile', path: '/student/about-you', needsConsent: true },
  { label: 'Education', path: '/student/school', needsConsent: true },
  { label: 'Exam and course', path: '/student/change-exam' },
  { label: 'Fee need', path: '/student/course-fee', needsConsent: true },
  { label: 'Documents', path: '/student/documents', needsConsent: true },
  { label: 'Progress', path: '/student/progress' },
  { label: 'Funding', path: '/student/funding' },
]

export const getMainNavigation = ({ completedSteps, status }, activeLabel) =>
  mainNavigation.map(({ needsConsent, ...item }) => {
    const isDisabled = Boolean(needsConsent) && !completedSteps.includes(1)

    return {
      ...item,
      path: item.path ?? getStatusPath(status),
      isActive: item.label === activeLabel,
      isDisabled,
      status: isDisabled ? 'Locked' : undefined,
    }
  })
