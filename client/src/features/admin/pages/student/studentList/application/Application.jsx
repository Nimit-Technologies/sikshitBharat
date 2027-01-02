import ApplicationDetails from '@/features/admin/components/student/studentList/application/ApplicationDetails'
import { useGetStudentApplicationQuery } from '@/features/admin/services/studentApi'

// Application tab of the student profile.
// Fetches the data here and passes it to the design component as props.
// The action buttons stay disabled until their handlers (API mutations) are passed in.
const Application = ({ student, tabNumber }) => {
  const { data, isLoading, isError, refetch } = useGetStudentApplicationQuery(student.id)
  const title = tabNumber ? `Tab ${tabNumber} · Application` : 'Application'

  if (isLoading) {
    return <p className="py-8 text-center text-sm text-muted-foreground">Loading application…</p>
  }

  if (isError) {
    return (
      <div className="space-y-2 py-8 text-center text-sm">
        <p className="text-muted-foreground">Could not load application details.</p>
        <button type="button" onClick={refetch} className="cursor-pointer underline">
          Try again
        </button>
      </div>
    )
  }

  return <ApplicationDetails title={title} application={data} />
}

export default Application
