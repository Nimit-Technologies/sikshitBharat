import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { HandleSSOCallback } from '@clerk/react'
import { Button, ScreenCard } from '@/shared/components/common'

const TIMEOUT = 10000
const NEW_ACCOUNT_WINDOW = 10000

// Clerk creates a new user together with their first session.
const isNewAccount = ({ user, createdAt } = {}) =>
  Boolean(user) && Math.abs(createdAt - user.createdAt) < NEW_ACCOUNT_WINDOW

// Google sends the user back here. Clerk finishes the sign-in, or creates the account the first time.
// New users continue to `newUserPath`, returning users to `nextPath`.
const SsoCallback = ({ signInPath, nextPath, newUserPath }) => {
  const navigate = useNavigate()
  const [isTimedOut, setIsTimedOut] = useState(false)

  // Clerk does nothing when the user cancels at Google, so offer a way back.
  useEffect(() => {
    const timer = setTimeout(() => setIsTimedOut(true), TIMEOUT)
    return () => clearTimeout(timer)
  }, [])

  const handleFailure = () => navigate(signInPath, { replace: true, state: { hasFailed: true } })

  const handleSuccess = ({ session, decorateUrl }) => {
    const url = decorateUrl(isNewAccount(session) ? newUserPath : nextPath)
    // Clerk returns a full URL when the browser needs a page load to keep the session.
    if (url.startsWith('http')) window.location.href = url
    else navigate(url, { replace: true })
  }

  return (
    <ScreenCard
      title={isTimedOut ? 'Sign-in didn’t finish' : 'Signing you in…'}
      description={
        isTimedOut ? 'You may have cancelled at Google. Please try again.' : 'This takes a few seconds.'
      }
      actions={
        isTimedOut && (
          <Button to={signInPath} replace>
            Try again
          </Button>
        )
      }
    >
      <HandleSSOCallback
        navigateToApp={handleSuccess}
        navigateToSignIn={handleFailure}
        navigateToSignUp={handleFailure}
      />
    </ScreenCard>
  )
}

export default SsoCallback
