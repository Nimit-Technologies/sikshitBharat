import { useSelector } from 'react-redux'
import { Outlet, useLocation } from 'react-router-dom'
import { Badge } from '@/features/student/components/common'
import { mainNavigation } from '@/features/student/data/navigation'
import { getScreen } from '@/features/student/data/screens'
import { getPublicName } from '@/features/student/lib/format'
import { selectStudent } from '@/features/student/slice'
import StudentShell from './studentShell'

// Shell for screens after the application is submitted. data/screens.js sets each
// screen's `title` (text, or a function of the student), `active` navigation label and `badge`.
const DashboardLayout = () => {
  const student = useSelector(selectStudent)
  const { title, active, badge } = getScreen(useLocation().pathname)

  return (
    <StudentShell
      navLabel="Main"
      brandPath="/student/home"
      items={mainNavigation.map((item) => ({ ...item, isActive: item.label === active }))}
      title={typeof title === 'function' ? title(student) : title}
      meta={badge && <Badge tone={badge.tone}>{badge.label}</Badge>}
      studentName={getPublicName(student.about)}
    >
      <Outlet />
    </StudentShell>
  )
}

export default DashboardLayout
