import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { Button, Notice, ScreenCard } from '@/shared/components/common'
import { FormInput, OtpInput } from '@/shared/components/form'
import useAccount from '@/features/auth/hooks/useAccount'
import useCountdown from '@/features/auth/hooks/useCountdown'
import { formatMobile, isMobile, isOtpComplete, MOBILE_ERROR } from '@/shared/lib/mobile'
import { saveAccount } from '@/features/auth/slice'

// Seconds.
const CODE_EXPIRY = 300
const RESEND_WAIT = 30

const CodeEntry = ({ mobile, code, onChange }) => {
  const expiry = useCountdown(CODE_EXPIRY)
  const resend = useCountdown(RESEND_WAIT)

  const handleResend = () => {
    onChange('')
    expiry.restart()
    resend.restart()
  }

  return (
    <>
      <div className="h-px bg-student-line" />

      <OtpInput label={`Enter the code sent to ${formatMobile(mobile)}`} value={code} onChange={onChange} />

      <div className="flex justify-between text-[13px] text-student-muted">
        <span>{expiry.remaining > 0 ? `Code expires in ${expiry.label}` : 'Code expired'}</span>

        {resend.remaining > 0 ? (
          <span>Resend in {resend.label}</span>
        ) : (
          <Button variant="link" onClick={handleResend}>
            Resend code
          </Button>
        )}
      </div>

      <Notice tone="warning">Wrong code? After 5 wrong tries, wait 15 minutes.</Notice>
    </>
  )
}

// `nextPath` is where the role continues once the number is verified; `mobileHint` is its advice on which number to use.
const VerifyMobile = ({ nextPath, mobileHint }) => {
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const account = useAccount()
  const [mobile, setMobile] = useState(account.mobile)
  const [isCodeSent, setIsCodeSent] = useState(false)
  const [code, setCode] = useState('')
  const [error, setError] = useState('')

  // TODO: send and check the code through the API.
  const handleSubmit = () => {
    if (isCodeSent) {
      dispatch(saveAccount({ mobile }))
      navigate(nextPath)
    } else if (isMobile(mobile)) {
      setError('')
      setIsCodeSent(true)
    } else {
      setError(MOBILE_ERROR)
    }
  }

  const handleChangeNumber = () => {
    setIsCodeSent(false)
    setCode('')
  }

  return (
    <ScreenCard
      title="Verify your mobile number"
      description={`Signed in as ${account.email}. We’ll send a 6-digit code by SMS.`}
      onSubmit={handleSubmit}
      blockedReason={isCodeSent && !isOtpComplete(code) ? 'Enter all 6 digits of the code.' : ''}
      actions={
        isCodeSent ? (
          <>
            {/* Keys stop React turning this into "Send code" mid-click, which would submit the form. */}
            <Button key="change" variant="text" onClick={handleChangeNumber}>
              Change number
            </Button>
            <Button type="submit">Verify and continue</Button>
          </>
        ) : (
          <Button key="send" type="submit">
            Send code
          </Button>
        )
      }
    >
      <div className="grid grid-cols-[72px_minmax(0,1fr)] gap-4 sm:grid-cols-[96px_minmax(0,1fr)]">
        <FormInput name="countryCode" label="Country" value="+91" readOnly />

        <FormInput
          name="mobile"
          label="Mobile number"
          type="tel"
          autoComplete="tel-national"
          required
          readOnly={isCodeSent}
          className="read-only:bg-white"
          value={mobile}
          onChange={(event) => setMobile(event.target.value)}
          hint={mobileHint}
          error={error}
        />
      </div>

      {isCodeSent && <CodeEntry mobile={mobile} code={code} onChange={setCode} />}
    </ScreenCard>
  )
}

export default VerifyMobile
