import { useNavigate } from 'react-router-dom'

import StudentHeader from '@/features/student/components/layout/studentHeader'
import StudentSidebar from '@/features/student/components/layout/studentSidebar'
import ExamCourseForm from '@/features/student/components/sections/examCourseForm'
import examCourseData from '@/features/student/data/examCourseData'

const ExamCourse = () => {
  const navigate = useNavigate()

  const sidebarData = {
    ...examCourseData.sidebar,
    title: examCourseData.sidebar.applicationLabel,
    description: examCourseData.sidebar.academicYear,
    steps: examCourseData.sidebar.steps.map((step) => ({
      id: step.id,
      label: step.label,
    })),
  }

  const handleSelectBatch = (selection) => {
    console.log('Selected exam and batch:', selection)
    navigate('/student/fee-need')
  }

  const handleRequestInstitute = () => {
    console.log('Request institute selected')
  }

  return (
    <div className="min-h-screen bg-[#F5F6FA]">
      <div className="grid min-h-screen grid-cols-1 lg:grid-cols-[280px_1fr]">
        <aside className="hidden lg:block">
          <StudentSidebar data={sidebarData} />
        </aside>

        <div className="flex min-w-0 flex-col">
          <StudentHeader data={examCourseData.header} />

          <main className="mx-auto w-full max-w-5xl px-4 py-6 sm:px-6 lg:px-10 lg:py-8">
            <ExamCourseForm
              data={examCourseData.form}
              onSelectBatch={handleSelectBatch}
              onRequestInstitute={handleRequestInstitute}
            />
          </main>
        </div>
      </div>
    </div>
  )
}

export default ExamCourse
