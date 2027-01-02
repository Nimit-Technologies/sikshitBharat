import { useNavigate } from 'react-router-dom'
import { useStartApplicationMutation } from '@/features/student/api'
import useStudent from '@/features/student/hooks/useStudent'
import { getStartBlocker } from '@/features/student/lib/paths'

// Opens a new draft and goes to step 1, or to what has to be done first.
export default function useStartApplication() {
  const navigate = useNavigate()
  const student = useStudent()
  const [startApplication] = useStartApplicationMutation()

  return async () => {
    const blocker = getStartBlocker(student)
    if (blocker) {
      navigate(blocker, { state: { returnPath: '/student/application' } })
      return
    }
    await startApplication().unwrap()
    navigate('/student/consent')
  }
}
