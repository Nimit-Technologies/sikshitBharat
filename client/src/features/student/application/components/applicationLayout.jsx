import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { applicationSteps } from '@/features/student/application/data/steps'
import { getScreen } from '@/features/student/data/screens'
import { getPublicName } from '@/features/student/lib/format'
import useStudent from '@/features/student/hooks/useStudent'
import { getStepBlocker } from '@/features/student/lib/paths'
import { Notice } from '@/shared/components/common'
import StudentShell from '@/features/student/components/layout/studentShell'

// Shell for the seven application steps. Steps 2–7 stay locked until consent is given.
// data/screens.js sets each screen's `title` and `step`. Overview screens have no `step`;
// `isExpired` marks every later step as expired.
const ApplicationLayout = () => {
  const { pathname } = useLocation()
  const { title, step, item, isExpired = false } = getScreen(pathname)
  const student = useStudent()
  const { about, academicYear, completedSteps, canEdit } = student
  const hasConsent = completedSteps.includes(1)

  // Typing the address or following a dashboard link must not skip what comes first.
  const blocker = getStepBlocker({ ...student, step })
  if (blocker) return <Navigate to={blocker} replace state={{ returnPath: pathname }} />

  const isLocked = Boolean(item) && !canEdit(item)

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
      otherLinks={[{ label: 'My dashboard', path: '/student/home' }]}
      caption={`Application ${academicYear}`}
      items={items}
      title={title}
      meta={<span>{step ? `Step ${step} of ${applicationSteps.length}` : academicYear}</span>}
      studentName={getPublicName(about)}
    >
      {isLocked && (
        <div className="mb-5">
          <Notice>You can’t change this after submitting, unless your verifier asks for it.</Notice>
        </div>
      )}
      {/* A disabled fieldset turns off every input and button inside; links keep working. */}
      <fieldset disabled={isLocked} className="contents">
        <Outlet />
      </fieldset>
    </StudentShell>
  )
}

export default ApplicationLayout
