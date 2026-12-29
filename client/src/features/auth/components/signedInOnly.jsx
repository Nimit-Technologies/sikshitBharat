import { Navigate, Outlet } from 'react-router-dom'
import { useAuth } from '@clerk/react'

// Wraps the private routes of a role. A signed-out user goes to `redirectTo` instead.
// This only hides the screens; the API must check the user as well.
const SignedInOnly = ({ redirectTo }) => {
  const { isLoaded, isSignedIn } = useAuth()

  // Clerk is also "not loaded" for a moment while a sign-in finishes, so wait before deciding.
  if (!isLoaded) return null

  return isSignedIn ? <Outlet /> : <Navigate to={redirectTo} replace />
}

export default SignedInOnly
