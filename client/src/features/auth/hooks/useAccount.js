import { useUser } from '@clerk/react'

// The signed-in user's Google account, from Clerk.
export default function useAccount() {
  const { user } = useUser()

  return {
    email: user?.primaryEmailAddress?.emailAddress ?? '',
    firstName: user?.firstName ?? '',
    lastName: user?.lastName ?? '',
  }
}
