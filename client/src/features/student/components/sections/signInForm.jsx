import { useState } from 'react'
import { FormCard, FormButton, FormCheckbox } from '../common'

const SignInForm = ({ data, onSendOtp, onVerifyOtp }) => {
  const [mobile, setMobile] = useState('')
  const [acceptedTerms, setAcceptedTerms] = useState(false)
  const [showOtp, setShowOtp] = useState(false)
  const [otp, setOtp] = useState(['', '', '', '', '', ''])
  const [error, setError] = useState('')

  const handleSendOtp = () => {
    if (!/^[6-9]\d{9}$/.test(mobile)) {
      setError(data.validation.mobileInvalid)
      return
    }

    if (!acceptedTerms) {
      setError(data.validation.termsRequired)
      return
    }

    setError('')
    setShowOtp(true)
    onSendOtp?.(mobile)
  }

  const handleOtpChange = (index, value) => {
    const digit = value.replace(/\D/g, '').slice(-1)

    setOtp((previous) => {
      const updated = [...previous]
      updated[index] = digit
      return updated
    })
  }

  const handleVerify = () => {
    const enteredOtp = otp.join('')

    if (enteredOtp.length !== data.otpLength) {
      setError(data.validation.otpInvalid)
      return
    }

    setError('')
    onVerifyOtp?.({ mobile, otp: enteredOtp })
  }

  const handleChangeNumber = () => {
    setShowOtp(false)
    setOtp(['', '', '', '', '', ''])
    setError('')
  }

  return (
    <div className="w-full max-w-[820px] pb-28 sm:pb-0">
      <FormCard title={data.title} description={data.description}>
        <div className="space-y-5">
          {/* Mobile Number */}
          <div>
            <label className="mb-2 block text-sm font-medium text-[#454950]">{data.mobileLabel}</label>

            <div className="flex gap-2">
              <div className="flex h-10 w-24 shrink-0 items-center rounded-xl border border-[#D9DDE5] bg-white px-3 text-sm">
                {data.countryCode}
              </div>

              <input
                type="tel"
                value={mobile}
                maxLength={10}
                disabled={showOtp}
                placeholder={data.mobilePlaceholder}
                onChange={(event) => {
                  setMobile(event.target.value.replace(/\D/g, '').slice(0, 10))
                  setError('')
                }}
                className="h-10 min-w-0 flex-1 rounded-xl border border-[#D9DDE5] px-4 text-sm outline-none focus:border-[#24458F] disabled:bg-gray-50"
              />
            </div>
          </div>

          {/* Terms and Privacy */}
          {!showOtp && (
            <FormCheckbox
              checked={acceptedTerms}
              onChange={setAcceptedTerms}
              label={
                <span className="text-xs text-[#62666D]">
                  {data.termsText}{' '}
                  <a href="/terms" className="text-[#24458F] underline">
                    {data.termsLabel}
                  </a>{' '}
                  {data.termsSeparator}{' '}
                  <a href="/privacy" className="text-[#24458F] underline">
                    {data.privacyLabel}
                  </a>
                </span>
              }
            />
          )}

          {/* OTP appears only after Send OTP */}
          {showOtp && (
            <>
              <div className="border-t border-[#E5E7EB]" />

              <div>
                <label className="mb-3 block text-sm font-medium text-[#454950]">
                  {data.otpDescription} {data.countryCode} {mobile}
                </label>

                <div className="grid grid-cols-6 gap-2">
                  {otp.map((digit, index) => (
                    <input
                      key={index}
                      type="text"
                      inputMode="numeric"
                      maxLength={1}
                      value={digit}
                      onChange={(event) => handleOtpChange(index, event.target.value)}
                      className="h-11 min-w-0 rounded-xl border border-[#D9DDE5] text-center text-base font-medium outline-none focus:border-[#24458F]"
                    />
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#737780]">
                <span>
                  {data.expiryMessage} {data.expiryTime}
                </span>

                <button type="button" onClick={() => onSendOtp?.(mobile)} className="underline">
                  {data.resendWaitMessage} {data.resendTime}
                </button>
              </div>
            </>
          )}

          {error && <p className="text-sm text-red-500">{error}</p>}
        </div>
      </FormCard>

      {/* Action Buttons */}
      <div
        className="
        fixed bottom-0 left-0 z-30 flex w-full flex-col-reverse
        items-center gap-2 border-t border-[#E5E7EB]
        bg-white px-4 py-3

        sm:static sm:mt-4 sm:flex-row sm:justify-end
        sm:gap-4 sm:border-0 sm:bg-transparent sm:p-0
      "
      >
        {showOtp ? (
          <>
            <button
              type="button"
              onClick={handleChangeNumber}
              className="py-2 text-sm font-semibold text-[#24458F]"
            >
              {data.changeNumberLabel}
            </button>

            <FormButton block onClick={handleVerify} className="w-full sm:w-auto sm:min-w-[210px]">
              {data.verifyLabel}
            </FormButton>
          </>
        ) : (
          <FormButton block onClick={handleSendOtp} className="w-full sm:w-auto sm:min-w-[210px]">
            {data.sendOtpLabel}
          </FormButton>
        )}
      </div>
    </div>
  )
}

export default SignInForm
