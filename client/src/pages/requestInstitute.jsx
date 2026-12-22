import { useNavigate } from 'react-router-dom'

import StudentHeader from '@/features/student/components/layout/studentHeader'
import StudentSidebar from '@/features/student/components/layout/studentSidebar'
import RequestInstituteForm from '@/features/student/components/sections/requestInstituteForm'
import requestInstituteData from '@/features/student/data/requestInstituteData'

const RequestInstitute = () => {
  const navigate = useNavigate()

  const sidebarData = {
    ...requestInstituteData.sidebar,
    title: requestInstituteData.sidebar.applicationLabel,
    description: requestInstituteData.sidebar.academicYear,
    steps: requestInstituteData.sidebar.steps.map((step) => ({
      id: step.id,
      label: step.label,
    })),
  }

  const handleSubmit = (formData) => {
    console.log('Institute request:', formData)
    navigate('/student/fee-need')
  }

  const handleBack = () => {
    navigate('/student/exam-course')
  }

  return (
    <div className="min-h-screen bg-[#F5F6FA]">
      <div className="grid min-h-screen grid-cols-1 lg:grid-cols-[280px_1fr]">
        <aside className="hidden lg:block">
          <StudentSidebar data={sidebarData} />
        </aside>

        <div className="flex min-w-0 flex-col">
          <StudentHeader data={requestInstituteData.header} />

          <main className="mx-auto w-full max-w-5xl px-4 py-6 sm:px-6 lg:px-10 lg:py-8">
            <RequestInstituteForm
              data={requestInstituteData.form}
              onSubmit={handleSubmit}
              onBack={handleBack}
            />
          </main>
        </div>
      </div>
    </div>
  )
}

export default RequestInstitute
