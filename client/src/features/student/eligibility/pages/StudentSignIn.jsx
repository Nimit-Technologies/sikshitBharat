import { useLocation } from 'react-router-dom'
import SignIn from '@/features/auth/pages/SignIn'

const StudentSignIn = () => {
  const { state } = useLocation()
  // Set by the eligibility check. Students also come here to sign in, without checking first.
  const isEligible = Boolean(state?.isEligible)

  return (
    <SignIn
      title={isEligible ? 'Create your account' : 'Sign in'}
      description={
        isEligible
          ? 'You’re eligible. Use your Google account to sign up. Already signed up? The same button signs you in.'
          : 'Use the Google account you signed up with. New here? Go back and check if you can apply first.'
      }
      backPath={isEligible ? '/student/eligibility' : '/student'}
      callbackPath="/student/sso-callback"
      nextPath="/student/home"
    />
  )
}

export default StudentSignIn
