import { useNavigate } from 'react-router-dom'

import StudentHeader from '@/features/student/components/layout/studentHeader'
import StudentSidebar from '@/features/student/components/layout/studentSidebar'
import FeeNeedForm from '@/features/student/components/sections/feeNeedForm'
import feeNeedData from '@/features/student/data/feeNeedData'
import marksData from '@/features/student/data/marksData'

const FeeNeed = () => {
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
    console.log('Fee Need Data:', formData)
    navigate('/student/next-step')
  }

  const handleBack = () => {
    navigate('/student/request-institute')
  }

  return (
    <div className="min-h-screen bg-[#F5F6FA]">
      <div className="grid min-h-screen grid-cols-1 lg:grid-cols-[290px_1fr]">
        <aside className="hidden lg:block">
          <StudentSidebar data={sidebarData} />
        </aside>

        <div className="flex min-w-0 flex-col">
          <StudentHeader data={marksData.header} />

          <main className="mx-auto w-full max-w-5xl px-4 py-6 pb-28 sm:px-6 sm:py-8 sm:pb-8 lg:px-10 lg:py-10">
            <div className="mb-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#24458F]">
                {feeNeedData.pageTitle}
              </p>

              <p className="mt-1 text-xs text-[#697386]">{feeNeedData.stepLabel}</p>
            </div>

            <FeeNeedForm data={feeNeedData} onSubmit={handleSubmit} onBack={handleBack} />
          </main>
        </div>
      </div>
    </div>
  )
}

export default FeeNeed
