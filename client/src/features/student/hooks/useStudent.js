import { useSelector } from 'react-redux'
import useAccount from '@/features/auth/hooks/useAccount'
import { selectStudent } from '@/features/student/slice'

// The student's draft, with the name from their Google account until they fill in step 2.
export default function useStudent() {
  const student = useSelector(selectStudent)
  const { firstName, lastName } = useAccount()
  const { about } = student

  return {
    ...student,
    about: {
      ...about,
      firstName: about.firstName || firstName,
      lastName: about.lastName || lastName,
    },
  }
}
