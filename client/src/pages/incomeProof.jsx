import { useNavigate } from 'react-router-dom'

import StudentHeader from '@/features/student/components/layout/studentHeader'
import StudentSidebar from '@/features/student/components/layout/studentSidebar'
import IncomeProofForm from '@/features/student/components/sections/incomeProofForm'
import incomeProofData from '@/features/student/data/incomeProofData'
import marksData from '@/features/student/data/marksData'

const IncomeProof = () => {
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
    title: incomeProofData.pageTitle,
  }

  const handleSubmit = (formData) => {
    console.log('Income Proof Data:', formData)
    navigate('/student/documents')
  }

  const handleCancel = () => {
    navigate('/student/documents')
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
            <IncomeProofForm data={incomeProofData.form} onSubmit={handleSubmit} onCancel={handleCancel} />
          </main>
        </div>
      </div>
    </div>
  )
}

export default IncomeProof
