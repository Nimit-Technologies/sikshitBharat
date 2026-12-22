import { useNavigate } from 'react-router-dom'

import StudentHeader from '@/features/student/components/layout/studentHeader'
import StudentSidebar from '@/features/student/components/layout/studentSidebar'
import GuardianDetailsForm from '@/features/student/components/sections/guardianDetailsForm'
import guardianDetailsData from '@/features/student/data/guardianDetailsData'

const GuardianDetails = () => {
  const navigate = useNavigate()

  const sidebarData = {
    ...guardianDetailsData.sidebar,
    title: guardianDetailsData.sidebar.applicationLabel,
    description: guardianDetailsData.sidebar.academicYear,
    steps: guardianDetailsData.sidebar.steps.map((step) => ({
      id: step.id,
      label: step.label,
    })),
  }

  const handleSubmit = (formData) => {
    console.log('Guardian details:', formData)
  }

  const handleBack = () => {
    navigate('/student/address')
  }

  return (
    <div className="min-h-screen bg-[#F5F6FA]">
      <div className="grid min-h-screen grid-cols-1 lg:grid-cols-[290px_1fr]">
        <aside className="hidden lg:block">
          <StudentSidebar data={sidebarData} />
        </aside>

        <div className="flex min-w-0 flex-col">
          <StudentHeader data={guardianDetailsData.header} />

          <main className="mx-auto w-full max-w-5xl px-4 py-6 sm:px-6 lg:px-10 lg:py-10">
            <GuardianDetailsForm
              data={guardianDetailsData.form}
              onSubmit={handleSubmit}
              onBack={handleBack}
            />
          </main>
        </div>
      </div>
    </div>
  )
}

export default GuardianDetails
