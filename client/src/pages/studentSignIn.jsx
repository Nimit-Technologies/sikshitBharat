import StudentLayout from '@/features/student/components/layout/studentLayout'
import StudentSidebar from '@/features/student/components/layout/studentSidebar'
import StudentHeader from '@/features/student/components/layout/studentHeader'
import SignInForm from '@/features/student/components/sections/signInForm'

import signInData from '@/features/student/data/signInData'

const StudentSignIn = () => {
  const { sidebar, header, form } = signInData

  const handleSendOtp = (mobile) => {
    console.log('Demo OTP requested for:', mobile)
  }

  const handleVerifyOtp = ({ mobile, otp }) => {
    console.log('Demo OTP verification:', { mobile, otp })
  }

  return (
    <StudentLayout
      sidebar={<StudentSidebar data={sidebar} />}
      header={<StudentHeader {...header} showLogin={false} />}
    >
      <SignInForm data={form} onSendOtp={handleSendOtp} onVerifyOtp={handleVerifyOtp} />
    </StudentLayout>
  )
}

export default StudentSignIn
