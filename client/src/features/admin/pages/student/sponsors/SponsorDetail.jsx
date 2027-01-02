import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { Button } from '@/shared/components/ui/button'
import StatusChange from '@/features/admin/components/status/StatusChange'
import SponsorsDetails from '@/features/admin/components/student/sponsors/SponsorsDetails'
import { useGetStudentSponsorsQuery } from '@/features/admin/services/studentApi'
import {
  STUDENT_STATUSES,
  dummyStudents,
  getStudentFullName,
} from '@/features/admin/data/student/dummyStudents'

const LIST_PATH = '/admin-dashboard/sponsors'
const profilePath = (studentId) => `/admin-dashboard/students/${studentId}`

// Admin: one student's sponsors.
// Fetches the data here and passes it to the design component as props.
// Note moderation stays disabled until its handlers (API mutations) are passed in.
const SponsorDetail = () => {
  const { studentId } = useParams()
  const { data, isLoading, isError, error, refetch } = useGetStudentSponsorsQuery(studentId)
  const student = dummyStudents.find((s) => s.id === studentId)
  // Status changed from the popup, by student id. Kept on screen until the API is connected.
  const [changedStatus, setChangedStatus] = useState({})

  if (isLoading) {
    return <p className="py-8 text-center text-sm text-muted-foreground">Loading sponsors…</p>
  }

  if (!student || isError) {
    const notFound = !student || error?.status === 404
    return (
      <section className="px-4 pb-6 sm:px-6 lg:px-8">
        <div className="space-y-3 rounded-xl border border-border bg-background p-8 text-center text-sm">
          <p className="text-muted-foreground">
            {notFound ? `No student found with ID “${studentId}”.` : 'Could not load sponsors.'}
          </p>
          <div className="flex justify-center gap-4">
            {!notFound && (
              <button type="button" onClick={refetch} className="cursor-pointer underline">
                Try again
              </button>
            )}
            <Link to={LIST_PATH} className="underline">
              Back to sponsors
            </Link>
          </div>
        </div>
      </section>
    )
  }

  const name = getStudentFullName(student)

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
            <h2 className="truncate text-lg font-semibold">{name}</h2>
            <p className="text-sm text-muted-foreground">
              {[student.applicationId, student.exam, student.institute].filter(Boolean).join(' · ')}
            </p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <StatusChange
            status={changedStatus[studentId] ?? student.status}
            options={STUDENT_STATUSES}
            subtitle={name}
            // TODO: call the update-status API here (status, remark) once the server has it.
            onChange={(status) => setChangedStatus((prev) => ({ ...prev, [studentId]: status }))}
          />
          <Button variant="outline" asChild>
            <Link to={profilePath(studentId)}>Open student profile</Link>
          </Button>
          <Button variant="outline" asChild>
            <Link to={LIST_PATH}>
              <ArrowLeft />
              Back
            </Link>
          </Button>
        </div>
      </div>

      <div className="rounded-xl border border-border bg-background p-4 sm:p-5">
        <SponsorsDetails sponsors={data} />
      </div>
    </section>
  )
}

export default SponsorDetail
