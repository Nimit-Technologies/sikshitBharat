import { useSelector } from 'react-redux'
import SsoCallback from '@/features/auth/pages/SsoCallback'
import { getSignInPath } from '@/features/student/lib/paths'
import { selectStudent } from '@/features/student/slice'

const StudentSsoCallback = () => {
  const { eligibility } = useSelector(selectStudent)

  return (
    <SsoCallback
      signInPath="/student/sign-in"
      nextPath={getSignInPath(eligibility)}
      newUserPath="/student/verify-mobile"
    />
  )
}

export default StudentSsoCallback
