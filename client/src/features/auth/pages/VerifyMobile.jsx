import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Button, ErrorNotice, Notice, ScreenCard } from '@/shared/components/common'
import { FormInput, OtpInput } from '@/shared/components/form'
import useAccount from '@/features/auth/hooks/useAccount'
import useCountdown from '@/features/auth/hooks/useCountdown'
import { formatMobile, isMobile, isOtpComplete, MOBILE_ERROR, mobileDigits } from '@/shared/lib/mobile'

// Seconds.
const CODE_EXPIRY = 300
const RESEND_WAIT = 30

const CodeEntry = ({ mobile, code, onChange, onResend }) => {
  const expiry = useCountdown(CODE_EXPIRY)
  const resend = useCountdown(RESEND_WAIT)

  const [error, setError] = useState(null)

  const handleResend = async () => {
    // Restarted first, so a second click cannot send another code.
    resend.restart()
    setError(null)
    try {
      await onResend()
      onChange('')
      expiry.restart()
    } catch (err) {
      setError(err)
    }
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

      <ErrorNotice error={error} />
      <Notice tone="warning">Wrong code? After 5 wrong tries, wait 15 minutes.</Notice>
    </>
  )
}

// `onSendCode(mobile)` and `onVerify({ mobile, otp })` are the role's API calls; `onVerify` returns the
// path to continue to. `mobileHint` is the role's advice on which number to use.
const VerifyMobile = ({ initialMobile = '', mobileHint, onSendCode, onVerify }) => {
  const navigate = useNavigate()
  const account = useAccount()
  const [mobile, setMobile] = useState(initialMobile)
  const [isCodeSent, setIsCodeSent] = useState(false)
  const [code, setCode] = useState('')
  const [error, setError] = useState('')

  const sendCode = () => onSendCode(mobileDigits(mobile))

  const handleSubmit = async () => {
    if (isCodeSent) {
      navigate(await onVerify({ mobile: mobileDigits(mobile), otp: code }))
    } else if (isMobile(mobile)) {
      setError('')
      await sendCode()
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

      {isCodeSent && <CodeEntry mobile={mobile} code={code} onChange={setCode} onResend={sendCode} />}
    </ScreenCard>
  )
}

export default VerifyMobile
