import HistoryDetails from '@/features/admin/components/student/studentList/history/HistoryDetails'
import { useGetStudentHistoryQuery } from '@/features/admin/services/studentApi'

// History tab of the student profile (view only).
// Fetches the data here and passes it to the design component as props.
const History = ({ student, tabNumber }) => {
  const { data, isLoading, isError, refetch } = useGetStudentHistoryQuery(student.id)
  const title = tabNumber ? `Tab ${tabNumber} · History` : 'History'

  if (isLoading) {
    return <p className="py-8 text-center text-sm text-muted-foreground">Loading history…</p>
  }

  if (isError) {
    return (
      <div className="space-y-2 py-8 text-center text-sm">
        <p className="text-muted-foreground">Could not load history.</p>
        <button type="button" onClick={refetch} className="cursor-pointer underline">
          Try again
        </button>
      </div>
    )
  }

  return <HistoryDetails title={title} changes={data.changes} />
}

export default History
