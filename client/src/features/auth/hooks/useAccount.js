import { useUser } from '@clerk/react'
import { useSelector } from 'react-redux'
import { selectAccount } from '@/features/auth/slice'

// The signed-in user's account. The name and email come from Clerk.
export default function useAccount() {
  const { user } = useUser()
  const account = useSelector(selectAccount)

  return {
    ...account,
    email: user?.primaryEmailAddress?.emailAddress ?? '',
    firstName: user?.firstName ?? '',
    lastName: user?.lastName ?? '',
  }
}
