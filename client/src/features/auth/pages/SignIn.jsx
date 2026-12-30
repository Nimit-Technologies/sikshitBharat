import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useAuth, useSignIn } from '@clerk/react'
import { Button, Notice, ScreenCard, SmallText } from '@/shared/components/common'
import { FormCheckbox } from '@/shared/components/form'

const SIGN_IN_ERROR = 'We couldn’t sign you in with Google. Please try again.'

// Opens an empty, centred window for Google. Returns null when the browser blocks popups.
const openPopup = () => {
  const width = 500
  const height = 640
  const left = Math.round(window.screenX + (window.outerWidth - width) / 2)
  const top = Math.round(window.screenY + (window.outerHeight - height) / 2)
  return window.open('about:blank', '', `width=${width},height=${height},left=${left},top=${top}`)
}

// Opens in a new tab, so the sign-in page stays as it is.
const LegalLink = (props) => <Link target="_blank" className="text-student-blue underline" {...props} />

// Google sign-in for every role. The role sets the paths, title and description, and can show its own
// details as children. `callbackPath` is the role's SsoCallback route.
// store/savedState.js keeps what was filled in so far if Google has to load in this page.
const SignIn = ({ title, description, backPath, callbackPath, nextPath, children }) => {
  const navigate = useNavigate()
  const { state } = useLocation()
  const { isLoaded, isSignedIn } = useAuth()
  const { signIn } = useSignIn()
  const [isLeaving, setIsLeaving] = useState(false)
  const [error, setError] = useState(state?.hasFailed ? SIGN_IN_ERROR : '')
  // Never pre-ticked: agreeing has to be the user's own choice.
  const [hasAgreed, setHasAgreed] = useState(false)

  // One flow for new and returning users: SsoCallback creates the account when there is none yet.
  const handleGoogleSignIn = async () => {
    if (!isLoaded) {
      setError('Sign-in is still loading. Please try again in a moment.')
      return
    }
    if (isSignedIn) {
      navigate(nextPath)
      return
    }

    // Open the popup before any await, or the browser blocks it. Without one, this page goes to Google.
    const popup = openPopup()
    setError('')
    setIsLeaving(true)

    // Clerk keeps waiting when the user closes the popup, so make the button usable again.
    const closedCheck = popup && setInterval(() => popup.closed && setIsLeaving(false), 500)

    try {
      const { error: clerkError } = await signIn.sso({
        strategy: 'oauth_google',
        redirectUrl: nextPath,
        redirectCallbackUrl: callbackPath,
        ...(popup && { popup }),
      })
      if (clerkError) throw clerkError
      // The popup is done: SsoCallback finishes the sign-in on this page.
      if (popup) navigate(callbackPath)
    } catch {
      popup?.close()
      setIsLeaving(false)
      setError(SIGN_IN_ERROR)
    } finally {
      clearInterval(closedCheck)
    }
  }

  return (
    <ScreenCard
      title={title}
      description={description}
      actions={
        <Button to={backPath} variant="text">
          Back
        </Button>
      }
    >
      <button
        type="button"
        disabled={!hasAgreed || isLeaving}
        onClick={handleGoogleSignIn}
        className="flex cursor-pointer items-center justify-center gap-3 rounded-[10px] border border-student-border bg-white p-3.5 text-base font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-student-blue disabled:cursor-not-allowed disabled:opacity-50"
      >
        <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="12" r="10" fill="none" stroke="#4B5563" strokeWidth="2" />
          <path d="M12 12h8" stroke="#4B5563" strokeWidth="2" />
        </svg>
        Continue with Google
      </button>

      {error && (
        <div role="alert">
          <Notice tone="danger">{error}</Notice>
        </div>
      )}

      <FormCheckbox
        label={
          <>
            I agree to the <LegalLink to="/terms">Terms</LegalLink> and{' '}
            <LegalLink to="/privacy-policy">Privacy notice</LegalLink>
          </>
        }
        checked={hasAgreed}
        onChange={(event) => setHasAgreed(event.target.checked)}
      />

      {children}

      <SmallText>Next, we’ll verify your mobile number by SMS.</SmallText>
    </ScreenCard>
  )
}

export default SignIn
