import { useNavigate } from 'react-router-dom'

import StudentHeader from '@/features/student/components/layout/studentHeader'
import StudentSidebar from '@/features/student/components/layout/studentSidebar'
import MarksForm from '@/features/student/components/sections/marksForm'
import marksData from '@/features/student/data/marksData'

const Marks = () => {
  const navigate = useNavigate()

  const sidebarData = {
    ...marksData.sidebar,
    title: marksData.sidebar.applicationLabel,
    description: marksData.sidebar.academicYear,
    steps: marksData.sidebar.steps.map((step) => ({
      id: step.id,
      label: step.label,
    })),
  }

  const handleSubmit = (formData) => {
    console.log('Marks details:', formData)
    navigate('/student/exam-course')
  }

  const handleBack = () => {
    navigate('/student/school')
  }

  return (
    <div className="min-h-screen bg-[#F5F6FA]">
      <div className="grid min-h-screen grid-cols-1 lg:grid-cols-[290px_1fr]">
        <aside className="hidden lg:block">
          <StudentSidebar data={sidebarData} />
        </aside>

        <div className="flex min-w-0 flex-col">
          <StudentHeader data={marksData.header} />

          <main className="mx-auto w-full max-w-5xl px-4 py-6 sm:px-6 lg:px-10 lg:py-10">
            <MarksForm data={marksData.form} onSubmit={handleSubmit} onBack={handleBack} />
          </main>
        </div>
      </div>
    </div>
  )
}

export default Marks
