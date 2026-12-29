import { useSelector } from 'react-redux'
import VerifyMobile from '@/features/auth/pages/VerifyMobile'
import { getSignUpPath } from '@/features/student/lib/paths'
import { selectStudent } from '@/features/student/slice'

const StudentVerifyMobile = () => {
  const { eligibility } = useSelector(selectStudent)

  return (
    <VerifyMobile
      nextPath={getSignUpPath(eligibility)}
      mobileHint="Use a number you’ll keep for the next two years. If you share this phone with your parent, that’s fine."
    />
  )
}

export default StudentVerifyMobile
