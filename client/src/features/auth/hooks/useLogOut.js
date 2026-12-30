import { useClerk } from '@clerk/react'
import { useNavigate } from 'react-router-dom'

// Ends the Clerk session and opens `path`. useSessionOwner then clears the work saved in this tab.
export default function useLogOut(path) {
  const { isSignedIn, signOut } = useClerk()
  const navigate = useNavigate()

  return () => (isSignedIn ? signOut({ redirectUrl: path }) : navigate(path))
}
