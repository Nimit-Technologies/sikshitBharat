import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import DropoutDetails from '@/features/admin/components/student/dropOuts/DropoutDetails'
import { useGetDropoutQuery } from '@/features/admin/services/dropoutApi'
import { useGetStudentHistoryQuery } from '@/features/admin/services/studentApi'
import { STUDENT_STATUSES } from '@/features/admin/data/student/dummyStudents'

const LIST_PATH = '/admin-dashboard/dropouts'
const profilePath = (studentId) => `/admin-dashboard/students/${studentId}`

// Admin: one dropped student.
// Fetches the dropout and the student's status history here and passes them to the design component as props.
const DropoutDetail = () => {
  const { studentId } = useParams()
  const dropout = useGetDropoutQuery(studentId)
  const history = useGetStudentHistoryQuery(studentId)
  // Status changed from the popup, by student id. Kept on screen until the API is connected.
  const [changedStatus, setChangedStatus] = useState({})

  if (dropout.isLoading || history.isLoading) {
    return <p className="py-8 text-center text-sm text-muted-foreground">Loading dropout…</p>
  }

  if (dropout.isError || history.isError) {
    const notFound = dropout.error?.status === 404
    return (
      <section className="px-4 pb-6 sm:px-6 lg:px-8">
        <div className="space-y-3 rounded-xl border border-border bg-background p-8 text-center text-sm">
          <p className="text-muted-foreground">
            {notFound ? `No dropped student found with ID “${studentId}”.` : 'Could not load the dropout.'}
          </p>
          <div className="flex justify-center gap-4">
            {!notFound && (
              <button
                type="button"
                onClick={() => {
                  dropout.refetch()
                  history.refetch()
                }}
                className="cursor-pointer underline"
              >
                Try again
              </button>
            )}
            <Link to={LIST_PATH} className="underline">
              Back to dropouts
            </Link>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="px-4 pb-6 sm:px-6 lg:px-8">
      <DropoutDetails
        dropout={dropout.data}
        changes={history.data.changes}
        profilePath={profilePath(studentId)}
        backPath={LIST_PATH}
        status={changedStatus[studentId] ?? 'Dropped'}
        statusOptions={STUDENT_STATUSES}
        // TODO: call the update-status API here (status, remark) once the server has it.
        onStatusChange={(status) => setChangedStatus((prev) => ({ ...prev, [studentId]: status }))}
      />
    </section>
  )
}

export default DropoutDetail
