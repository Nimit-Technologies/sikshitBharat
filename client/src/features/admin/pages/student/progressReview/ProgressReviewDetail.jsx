import { useState } from 'react'
import { Link, useParams, useSearchParams } from 'react-router-dom'
import ProgressReviewDetails from '@/features/admin/components/student/progressReview/ProgressReviewDetails'
import {
  useGetStudentExamCourseQuery,
  useGetStudentProgressQuery,
} from '@/features/admin/services/studentApi'
import { dummyStudents, getStudentFullName } from '@/features/admin/data/student/dummyStudents'

const LIST_PATH = '/admin-dashboard/progress-review'
const profilePath = (studentId) => `/admin-dashboard/students/${studentId}`

// Admin: one student's monthly progress. `?month=YYYY-MM` picks the month to show.
// Fetches the data here and passes it to the design component as props.
// "Flag entry" stays disabled until its handler (API mutation) is passed in.
const ProgressReviewDetail = () => {
  const { studentId } = useParams()
  const [searchParams] = useSearchParams()
  const progress = useGetStudentProgressQuery(studentId)
  const examCourse = useGetStudentExamCourseQuery(studentId)
  const student = dummyStudents.find((s) => s.id === studentId)
  // Status changed from the popup or "Save status", by student id. Kept on screen until the API is connected.
  const [changedStatus, setChangedStatus] = useState({})
  // TODO: call the update-progress-status API here (status, remark) once the server has it.
  const handleStatusChange = (status) => setChangedStatus((prev) => ({ ...prev, [studentId]: status }))

  const monthPath = (month) => `${LIST_PATH}/${studentId}?month=${month}`

  if (progress.isLoading || examCourse.isLoading) {
    return <p className="py-8 text-center text-sm text-muted-foreground">Loading progress…</p>
  }

  if (!student || progress.isError || examCourse.isError) {
    const notFound = !student || progress.error?.status === 404
    return (
      <section className="px-4 pb-6 sm:px-6 lg:px-8">
        <div className="space-y-3 rounded-xl border border-border bg-background p-8 text-center text-sm">
          <p className="text-muted-foreground">
            {notFound ? `No student found with ID “${studentId}”.` : 'Could not load progress.'}
          </p>
          <div className="flex justify-center gap-4">
            {!notFound && (
              <button
                type="button"
                onClick={() => {
                  progress.refetch()
                  examCourse.refetch()
                }}
                className="cursor-pointer underline"
              >
                Try again
              </button>
            )}
            <Link to={LIST_PATH} className="underline">
              Back to progress review
            </Link>
          </div>
        </div>
      </section>
    )
  }

  const header = {
    name: getStudentFullName(student),
    applicationId: student.applicationId,
    exam: student.exam,
    institute: examCourse.data.institute?.name,
    course: examCourse.data.course,
  }

  const status = changedStatus[studentId] ?? progress.data.status

  return (
    <section className="px-4 pb-6 sm:px-6 lg:px-8">
      <ProgressReviewDetails
        // Remounts when the status changes, so "Set status" always starts from the current one.
        key={`${studentId}-${status}`}
        student={header}
        progress={{ ...progress.data, status }}
        onStatusChange={handleStatusChange}
        onSaveStatus={handleStatusChange}
        month={searchParams.get('month')}
        monthPath={monthPath}
        profilePath={profilePath(studentId)}
        backPath={LIST_PATH}
      />
    </section>
  )
}

export default ProgressReviewDetail
