import { Navigate, Outlet } from 'react-router-dom'
import { useAuth } from '@clerk/react'

// Wraps the sign-up routes of a role. A signed-in user goes to `redirectTo` instead.
const SignedOutOnly = ({ redirectTo }) => {
  const { isLoaded, isSignedIn } = useAuth()

  // Wait for Clerk, so a signed-in user never sees the sign-up screen first.
  if (!isLoaded) return null

  return isSignedIn ? <Navigate to={redirectTo} replace /> : <Outlet />
}

export default SignedOutOnly
