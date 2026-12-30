import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { Button } from '@/shared/components/ui/button'
import { cn } from '@/shared/lib/utils'
import StatusChange from '@/shared/components/status/StatusChange'
import {
  STUDENT_STATUSES,
  dummyStudents,
  getStudentFullName,
} from '@/features/admin/data/student/dummyStudents'
import { TABS } from '@/features/admin/pages/student/studentList/profile/profileTabs'
import { useGetStudentProfileQuery } from '@/features/admin/services/studentApi'
const LIST_PATH = '/admin-dashboard/students'

// `content` is the tab's component; tabs without one are not built yet.
// `actionLabel` is the button at the top right of the tab heading.
// const TABS = [
//   { key: 'profile', label: 'Profile', content: StudentProfileTab, actionLabel: 'Edit (on request)' },
//   { key: 'guardian', label: 'Guardian and consent' },
//   { key: 'application', label: 'Application' },
//   { key: 'education', label: 'Education' },
//   { key: 'exam', label: 'Exam and course' },
//   { key: 'fee', label: 'Fee need' },
//   { key: 'documents', label: 'Documents' },
//   { key: 'progress', label: 'Progress' },
//   { key: 'sponsors', label: 'Sponsors' },
//   { key: 'history', label: 'History' },
// ]

const BackToList = () => (
  <Button variant="outline" asChild>
    <Link to={LIST_PATH}>
      <ArrowLeft />
      Back to list
    </Link>
  </Button>
)

// Admin: one student's full profile, split into tabs.
const StudentProfile = () => {
  const { studentId } = useParams()
  const [activeKey, setActiveKey] = useState(TABS[0].key)
  // Status changed from the popup, by student id. Kept on screen until the API is connected.
  const [changedStatus, setChangedStatus] = useState({})
  const found = dummyStudents.find((s) => s.id === studentId)
  // Same cached data as the Profile tab, so the header shows edits saved there.
  const { data: profile } = useGetStudentProfileQuery(studentId, { skip: !found })
  const student = found && profile ? { ...found, ...profile } : found

  if (!student) {
    return (
      <section className="px-4 pb-6 sm:px-6 lg:px-8">
        <div className="space-y-4 rounded-xl border border-border bg-background p-8 text-center">
          <p className="text-sm text-muted-foreground">No student found with ID “{studentId}”.</p>
          <BackToList />
        </div>
      </section>
    )
  }

  const activeIndex = TABS.findIndex((t) => t.key === activeKey)
  const activeTab = TABS[activeIndex]
  const TabContent = activeTab.content

  return (
    <section className="space-y-5 px-4 pb-6 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="flex flex-col gap-4 rounded-xl border border-border bg-background p-4 sm:flex-row sm:items-center sm:p-5">
        <div className="flex min-w-0 flex-1 items-center gap-4">
          <div
            className="size-14 shrink-0 rounded-full bg-muted-foreground/30 sm:size-16"
            aria-hidden="true"
          />
          <div className="min-w-0">
            <h2 className="truncate text-lg font-semibold">{getStudentFullName(student)}</h2>
            <p className="text-sm text-muted-foreground">
              {student.applicationId} · {student.studentType} · {student.exam} · {student.address.district},{' '}
              {student.address.state}
            </p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <StatusChange
            status={changedStatus[student.id] ?? student.status}
            options={STUDENT_STATUSES}
            subtitle={getStudentFullName(student)}
            // TODO: call the update-status API here (status, remark) once the server has it.
            onChange={(status) => setChangedStatus((prev) => ({ ...prev, [student.id]: status }))}
          />
          <Button variant="outline" disabled title="Not connected yet">
            Flag
          </Button>
          <BackToList />
        </div>
      </div>

      {/* Tabs */}
      <div
        role="tablist"
        aria-label="Student profile sections"
        className="flex flex-wrap border-b border-border"
      >
        {TABS.map((tab) => {
          const selected = tab.key === activeKey
          return (
            <button
              key={tab.key}
              type="button"
              role="tab"
              aria-selected={selected}
              onClick={() => setActiveKey(tab.key)}
              className={cn(
                '-mb-px cursor-pointer rounded-t-md border px-3 py-2 text-sm transition-colors',
                selected
                  ? 'border-border border-b-background bg-background font-medium'
                  : 'border-transparent bg-muted text-muted-foreground hover:text-foreground',
              )}
            >
              {tab.label}
            </button>
          )
        })}
      </div>

      {/* Selected tab */}
      <div role="tabpanel" className="rounded-xl border border-border bg-background p-4 sm:p-5">
        {!activeTab.ownHeader && (
          <div className="mb-4 flex items-center justify-between gap-3">
            <h2 className="font-semibold">
              Tab {activeIndex + 1} · {activeTab.label}
            </h2>
            {TabContent && activeTab.actionLabel && (
              <Button title="Not connected yet">{activeTab.actionLabel}</Button>
            )}
          </div>
        )}
        {TabContent ? (
          <TabContent student={student} tabNumber={activeIndex + 1} />
        ) : (
          <p className="py-8 text-center text-sm text-muted-foreground">Coming soon.</p>
        )}
      </div>
    </section>
  )
}

export default StudentProfile
