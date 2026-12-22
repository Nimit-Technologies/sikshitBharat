import { useNavigate } from 'react-router-dom'

import StudentHeader from '@/features/student/components/layout/studentHeader'
import StudentSidebar from '@/features/student/components/layout/studentSidebar'
import ContactDetailsForm from '@/features/student/components/sections/contactDetailsForm'
import contactDetailsData from '@/features/student/data/contactDetailsData'

const ContactDetails = () => {
  const navigate = useNavigate()

  const sidebarData = {
    ...contactDetailsData.sidebar,
    title: contactDetailsData.sidebar.applicationLabel,
    description: contactDetailsData.sidebar.academicYear,
    steps: contactDetailsData.sidebar.steps.map((step) => ({
      id: step.id,
      label: step.label,
    })),
  }

  const handleSubmit = (formData) => {
    console.log('Contact details:', formData)
  }

  const handleBack = () => {
    navigate('/student/personal-details')
  }

  return (
    <div className="min-h-screen bg-[#F5F6FA]">
      <div className="grid min-h-screen grid-cols-1 lg:grid-cols-[290px_1fr]">
        <aside className="hidden lg:block">
          <StudentSidebar data={sidebarData} />
        </aside>

        <div className="flex min-w-0 flex-col">
          <StudentHeader data={contactDetailsData.header} />

          <main className="mx-auto w-full max-w-5xl px-4 py-6 sm:px-6 lg:px-10 lg:py-10">
            <ContactDetailsForm data={contactDetailsData.form} onSubmit={handleSubmit} onBack={handleBack} />
          </main>
        </div>
      </div>
    </div>
  )
}

export default ContactDetails
