import EducationDetails from '@/features/admin/components/student/studentList/education/EducationDetails'
import { useGetStudentEducationQuery } from '@/features/admin/services/studentApi'

// Education tab of the student profile.
// Fetches the data here and passes it to the design component as props.
const Education = ({ student, tabNumber }) => {
  const { data, isLoading, isError, refetch } = useGetStudentEducationQuery(student.id)
  const title = tabNumber ? `Tab ${tabNumber} · Education` : 'Education'

  if (isLoading) {
    return <p className="py-8 text-center text-sm text-muted-foreground">Loading education…</p>
  }

  if (isError) {
    return (
      <div className="space-y-2 py-8 text-center text-sm">
        <p className="text-muted-foreground">Could not load education details.</p>
        <button type="button" onClick={refetch} className="cursor-pointer underline">
          Try again
        </button>
      </div>
    )
  }

  return <EducationDetails title={title} school={data.school} class10={data.class10} class12={data.class12} />
}

export default Education
