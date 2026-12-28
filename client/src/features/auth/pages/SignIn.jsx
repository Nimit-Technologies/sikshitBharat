import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Button, ScreenCard, SmallText } from '@/shared/components/common'
import { FormCheckbox } from '@/shared/components/form'

// Google sign-in for every role. The role sets the paths and description, and can show its own
// details as children.
const SignIn = ({ description, backPath, nextPath, children }) => {
  const navigate = useNavigate()
  // Ticked as in the design. Start it unticked before real students sign up.
  const [hasAgreed, setHasAgreed] = useState(true)

  // TODO: start Clerk's Google sign-in here.
  const handleGoogleSignIn = () => navigate(nextPath)

  return (
    <ScreenCard
      title="Create your account"
      description={description}
      actions={
        <Button to={backPath} variant="text">
          Back
        </Button>
      }
    >
      <button
        type="button"
        disabled={!hasAgreed}
        onClick={handleGoogleSignIn}
        className="flex cursor-pointer items-center justify-center gap-3 rounded-[10px] border border-student-border bg-white p-3.5 text-base font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-student-blue disabled:cursor-not-allowed disabled:opacity-50"
      >
        <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="12" r="10" fill="none" stroke="#4B5563" strokeWidth="2" />
          <path d="M12 12h8" stroke="#4B5563" strokeWidth="2" />
        </svg>
        Continue with Google
      </button>

      <FormCheckbox
        label="I agree to the Terms and Privacy notice"
        checked={hasAgreed}
        onChange={(event) => setHasAgreed(event.target.checked)}
      />

      {children}

      <SmallText>Next, we’ll verify your mobile number by SMS.</SmallText>
    </ScreenCard>
  )
}

export default SignIn
