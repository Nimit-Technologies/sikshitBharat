import { useNavigate } from 'react-router-dom'

import StudentHeader from '@/features/student/components/layout/studentHeader'
import StudentSidebar from '@/features/student/components/layout/studentSidebar'
import ReviewSubmitForm from '@/features/student/components/sections/reviewSubmitForm'
import reviewSubmitData from '@/features/student/data/reviewSubmitData'
import marksData from '@/features/student/data/marksData'

const ReviewSubmit = () => {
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
    title: reviewSubmitData.pageTitle,
  }

  const handleSubmit = () => {
    console.log('Application submitted')
  }

  const handleSave = () => {
    navigate('/student/home')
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
                {reviewSubmitData.pageTitle}
              </p>

              <p className="mt-1 text-xs text-[#697386]">{reviewSubmitData.stepLabel}</p>
            </div>

            <ReviewSubmitForm data={reviewSubmitData.form} onSubmit={handleSubmit} onSave={handleSave} />
          </main>
        </div>
      </div>
    </div>
  )
}

export default ReviewSubmit
