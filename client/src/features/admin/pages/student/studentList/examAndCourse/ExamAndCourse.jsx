import ExamCourseDetails from '@/features/admin/components/student/studentList/examAndCourse/ExamCourseDetails'
import { useGetStudentExamCourseQuery } from '@/features/admin/services/studentApi'

// Exam and course tab of the student profile.
// Fetches the data here and passes it to the design component as props.
// "Approve exam switch" stays disabled until its handler (API mutation) is passed in.
const ExamAndCourse = ({ student, tabNumber }) => {
  const { data, isLoading, isError, refetch } = useGetStudentExamCourseQuery(student.id)
  const title = tabNumber ? `Tab ${tabNumber} · Exam and course` : 'Exam and course'

  if (isLoading) {
    return <p className="py-8 text-center text-sm text-muted-foreground">Loading exam and course…</p>
  }

  if (isError) {
    return (
      <div className="space-y-2 py-8 text-center text-sm">
        <p className="text-muted-foreground">Could not load exam and course details.</p>
        <button type="button" onClick={refetch} className="cursor-pointer underline">
          Try again
        </button>
      </div>
    )
  }

  return <ExamCourseDetails title={title} examCourse={data} />
}

export default ExamAndCourse
