import { useNavigate } from 'react-router-dom'

import StudentHeader from '@/features/student/components/layout/studentHeader'
import StudentSidebar from '@/features/student/components/layout/studentSidebar'
import AddressDetailsForm from '@/features/student/components/sections/addressDetailsForm'
import addressDetailsData from '@/features/student/data/addressDetailsData'

const AddressDetails = () => {
  const navigate = useNavigate()

  const sidebarData = {
    ...addressDetailsData.sidebar,
    title: addressDetailsData.sidebar.applicationLabel,
    description: addressDetailsData.sidebar.academicYear,
    steps: addressDetailsData.sidebar.steps.map((step) => ({
      id: step.id,
      label: step.label,
    })),
  }

  const handleSubmit = (formData) => {
    console.log('Address details:', formData)
  }

  const handleBack = () => {
    navigate('/student/contact')
  }

  return (
    <div className="min-h-screen bg-[#F5F6FA]">
      <div className="grid min-h-screen grid-cols-1 lg:grid-cols-[290px_1fr]">
        <aside className="hidden lg:block">
          <StudentSidebar data={sidebarData} />
        </aside>

        <div className="flex min-w-0 flex-col">
          <StudentHeader data={addressDetailsData.header} />

          <main className="mx-auto w-full max-w-5xl px-4 py-6 sm:px-6 lg:px-10 lg:py-10">
            <AddressDetailsForm data={addressDetailsData.form} onSubmit={handleSubmit} onBack={handleBack} />
          </main>
        </div>
      </div>
    </div>
  )
}

export default AddressDetails
