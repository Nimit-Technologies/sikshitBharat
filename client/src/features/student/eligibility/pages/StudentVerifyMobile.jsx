import { useSelector } from 'react-redux'
import { Navigate } from 'react-router-dom'
import VerifyMobile from '@/features/auth/pages/VerifyMobile'
import {
  useJoinWaitlistMutation,
  useSendPhoneOtpMutation,
  useVerifyPhoneMutation,
} from '@/features/student/api'
import useStudent from '@/features/student/hooks/useStudent'
import { hasAnswers } from '@/features/student/lib/eligibility'
import { selectStudent } from '@/features/student/slice'

const StudentVerifyMobile = () => {
  const { eligibility, mobile } = useStudent()
  const { wantsWaitlist } = useSelector(selectStudent)
  const [sendPhoneOtp] = useSendPhoneOtpMutation()
  const [verifyPhone] = useVerifyPhoneMutation()
  const [joinWaitlist] = useJoinWaitlistMutation()

  // Signed up without checking first.
  if (!hasAnswers(eligibility)) {
    return <Navigate to="/student/edit-answers" replace state={{ returnPath: '/student/verify-mobile' }} />
  }

  const handleVerify = async (values) => {
    await verifyPhone(values).unwrap()
    if (!wantsWaitlist) return '/student/application'
    // Refused when an institute was added in the meantime: then they can apply.
    const { error } = await joinWaitlist()
    return error ? '/student/application' : '/student/waitlist'
  }

  return (
    <VerifyMobile
      initialMobile={mobile}
      onSendCode={(value) => sendPhoneOtp({ mobile: value }).unwrap()}
      onVerify={handleVerify}
      mobileHint="Use a number you’ll keep for the next two years. If you share this phone with your parent, that’s fine."
    />
  )
}

export default StudentVerifyMobile
