import { useSelector } from 'react-redux'
import { Outlet, useLocation } from 'react-router-dom'
import { ACADEMIC_YEAR, applicationSteps } from '@/features/student/application/data/steps'
import { getScreen } from '@/features/student/data/screens'
import { getPublicName } from '@/features/student/lib/format'
import { selectStudent } from '@/features/student/slice'
import StudentShell from '@/features/student/components/layout/studentShell'

// Shell for the seven application steps. Steps 2–7 stay locked until consent is given.
// data/screens.js sets each screen's `title` and `step`. Overview screens have no `step`;
// `isExpired` marks every later step as expired.
const ApplicationLayout = () => {
  const { title, step, isExpired = false } = getScreen(useLocation().pathname)
  const { about, completedSteps } = useSelector(selectStudent)
  const hasConsent = completedSteps.includes(1)

  const items = applicationSteps.map(({ id, label, path }) => {
    const isActive = id === step
    const isDisabled = !isActive && id > 1 && (isExpired || !hasConsent)

    let status
    if (isDisabled) status = isExpired ? 'Expired' : 'Locked'
    else if (!isActive && !isExpired && completedSteps.includes(id)) status = 'Done'

    return { label: `${id} · ${label}`, path, isActive, isDisabled, status }
  })

  return (
    <StudentShell
      navLabel="Application steps"
      brandPath="/student/application"
      caption={`Application ${ACADEMIC_YEAR}`}
      items={items}
      title={title}
      meta={<span>{step ? `Step ${step} of ${applicationSteps.length}` : ACADEMIC_YEAR}</span>}
      studentName={getPublicName(about)}
    >
      <Outlet />
    </StudentShell>
  )
}

export default ApplicationLayout
