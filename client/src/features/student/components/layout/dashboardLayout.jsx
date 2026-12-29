import { Outlet, useLocation } from 'react-router-dom'
import { Badge } from '@/features/student/components/common'
import { getMainNavigation } from '@/features/student/data/navigation'
import { getScreen } from '@/features/student/data/screens'
import { getPublicName } from '@/features/student/lib/format'
import useStudent from '@/features/student/hooks/useStudent'
import StudentShell from './studentShell'

// Shell for screens after the application is submitted. data/screens.js sets each
// screen's `title` (text, or a function of the student), `active` navigation label and `badge`.
const DashboardLayout = () => {
  const student = useStudent()
  const { title, active, badge: screenBadge } = getScreen(useLocation().pathname)
  const badge = typeof screenBadge === 'function' ? screenBadge(student) : screenBadge

  return (
    <StudentShell
      navLabel="Main"
      brandPath="/student/home"
      items={getMainNavigation(student.completedSteps, active)}
      title={typeof title === 'function' ? title(student) : title}
      meta={badge && <Badge tone={badge.tone}>{badge.label}</Badge>}
      studentName={getPublicName(student.about)}
    >
      <Outlet />
    </StudentShell>
  )
}

export default DashboardLayout
