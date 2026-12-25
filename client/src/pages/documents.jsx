import { useNavigate } from 'react-router-dom'

import StudentHeader from '@/features/student/components/layout/studentHeader'
import StudentSidebar from '@/features/student/components/layout/studentSidebar'
import DocumentsForm from '@/features/student/components/sections/documentsForm'
import documentsData from '@/features/student/data/documentsData'
import marksData from '@/features/student/data/marksData'

const Documents = () => {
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

  const headerData = {
    ...marksData.header,
    title: documentsData.pageTitle,
  }

  const handleSubmit = (formData) => {
    console.log('Documents Data:', formData)
    navigate('/student/your-story')
  }

  const handleBack = () => {
    navigate('/student/fee-need')
  }

  const handleFetch = () => {
    console.log('DigiLocker integration pending')
  }

  return (
    <div className="min-h-screen bg-[#F5F6FA]">
      <div className="grid min-h-screen grid-cols-1 lg:grid-cols-[290px_1fr]">
        <aside className="hidden lg:block">
          <StudentSidebar data={sidebarData} />
        </aside>

        <div className="flex min-w-0 flex-col">
          <StudentHeader data={headerData} />

          <main className="mx-auto w-full max-w-5xl px-4 py-6 pb-36 sm:px-6 sm:py-8 sm:pb-8 lg:px-10 lg:py-10">
            <div className="mb-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#24458F]">
                {documentsData.pageTitle}
              </p>

              <p className="mt-1 text-xs text-[#697386]">{documentsData.stepLabel}</p>
            </div>

            <DocumentsForm
              data={documentsData.form}
              onSubmit={handleSubmit}
              onBack={handleBack}
              onFetch={handleFetch}
            />
          </main>
        </div>
      </div>
    </div>
  )
}

export default Documents
