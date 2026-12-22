import { useNavigate } from 'react-router-dom'

import StudentHeader from '@/features/student/components/layout/studentHeader'
import StudentSidebar from '@/features/student/components/layout/studentSidebar'
import ConsentForm from '@/features/student/components/sections/consentForm'
import consentData from '@/features/student/data/consentData'

const Consent = () => {
  const navigate = useNavigate()

  const sidebarData = {
    ...consentData.sidebar,
    title: consentData.sidebar.applicationLabel,
    description: consentData.sidebar.academicYear,
    steps: consentData.sidebar.steps.map((step) => ({
      id: step.id,
      label: step.label,
    })),
  }

  const handleVerify = (otp) => {
    console.log('Guardian OTP:', otp)
  }

  const handleFinishLater = () => {
    navigate('/student/home')
  }

  const handleResendOtp = () => {
    console.log('Resend guardian OTP')
  }

  const handleDownloadForm = () => {
    console.log('Download consent form')
  }

  const handleUpload = (file) => {
    console.log('Consent form uploaded:', file)
  }

  return (
    <div className="min-h-screen bg-[#F5F6FA]">
      <div className="grid min-h-screen grid-cols-1 lg:grid-cols-[290px_1fr]">
        <aside className="hidden lg:block">
          <StudentSidebar data={sidebarData} />
        </aside>

        <div className="flex min-w-0 flex-col">
          <StudentHeader data={consentData.header} />

          <main className="mx-auto w-full max-w-5xl px-4 py-6 sm:px-6 lg:px-10 lg:py-10">
            <ConsentForm
              data={consentData.form}
              onVerify={handleVerify}
              onFinishLater={handleFinishLater}
              onResendOtp={handleResendOtp}
              onDownloadForm={handleDownloadForm}
              onUpload={handleUpload}
            />
          </main>
        </div>
      </div>
    </div>
  )
}

export default Consent
