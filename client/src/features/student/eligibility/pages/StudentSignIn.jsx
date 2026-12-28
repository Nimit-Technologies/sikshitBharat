import { useSelector } from 'react-redux'
import SignIn from '@/features/auth/pages/SignIn'
import EligibilitySummary from '@/features/student/eligibility/components/eligibilitySummary'
import { selectStudent } from '@/features/student/slice'

const StudentSignIn = () => {
  const { eligibility } = useSelector(selectStudent)

  return (
    <SignIn
      description="You’re eligible. Use your Google account to sign up. Already signed up? The same button signs you in."
      backPath="/student/eligibility"
      nextPath="/student/verify-mobile"
    >
      <EligibilitySummary
        title="Your eligibility answers"
        answers={eligibility}
        note="Saved with your account and filled into your application."
      />
    </SignIn>
  )
}

export default StudentSignIn
