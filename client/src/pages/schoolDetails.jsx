import { useNavigate } from 'react-router-dom'

import StudentHeader from '@/features/student/components/layout/studentHeader'
import StudentSidebar from '@/features/student/components/layout/studentSidebar'
import SchoolDetailsForm from '@/features/student/components/sections/schoolDetailsForm'
import schoolDetailsData from '@/features/student/data/schoolDetailsData'

const SchoolDetails = () => {
  const navigate = useNavigate()

  const sidebarData = {
    ...schoolDetailsData.sidebar,
    title: schoolDetailsData.sidebar.applicationLabel,
    description: schoolDetailsData.sidebar.academicYear,
    steps: schoolDetailsData.sidebar.steps.map((step) => ({
      id: step.id,
      label: step.label,
    })),
  }

  const handleSubmit = (formData) => {
    console.log('School details:', formData)
  }

  const handleBack = () => {
    navigate('/student/consent')
  }

  return (
    <div className="min-h-screen bg-[#F5F6FA]">
      <div className="grid min-h-screen grid-cols-1 lg:grid-cols-[290px_1fr]">
        <aside className="hidden lg:block">
          <StudentSidebar data={sidebarData} />
        </aside>

        <div className="flex min-w-0 flex-col">
          <StudentHeader data={schoolDetailsData.header} />

          <main className="mx-auto w-full max-w-5xl px-4 py-6 sm:px-6 lg:px-10 lg:py-10">
            <SchoolDetailsForm data={schoolDetailsData.form} onSubmit={handleSubmit} onBack={handleBack} />
          </main>
        </div>
      </div>
    </div>
  )
}

export default SchoolDetails
