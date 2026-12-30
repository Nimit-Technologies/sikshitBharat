import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import SponsorVisibility from '@/features/student/application/components/sponsorVisibility'
import { Button, ErrorNotice, Notice, ScreenCard, SmallText } from '@/shared/components/common'
import { SectionHeading } from '@/features/student/components/common'
import { FormCheckbox, FormInput, OtpInput } from '@/shared/components/form'
import { FieldGrid, FormSelect, PillGroup } from '@/features/student/components/form'
import { photoChoices, relationshipCodes } from '@/features/student/data/options'
import useCountdown from '@/features/auth/hooks/useCountdown'
import { useSaveConsentMutation, useSendGuardianOtpMutation } from '@/features/student/api'
import useStudent from '@/features/student/hooks/useStudent'
import useFormValues from '@/features/student/hooks/useFormValues'
import { formatMobile, isMobile, isOtpComplete, mobileDigits } from '@/shared/lib/mobile'
import { DATE_ERROR, getAge, getPublicName } from '@/features/student/lib/format'
import { fromConsent } from '@/features/student/lib/mappers'
import { getPathAfterSaving } from '@/features/student/lib/paths'

// Seconds.
const RESEND_WAIT = 30

const getIntro = (age, isAdult, isSharedPhone) => {
  if (isAdult) return 'You are 18 or older, so you give consent yourself. No guardian OTP is needed.'
  if (isSharedPhone) return 'You and your guardian use the same phone. That’s common, and it’s fine.'
  if (age === null)
    return 'If you are under 18, your parent or guardian must agree before we collect your details.'
  return `You are ${age}, so your parent or guardian must agree before we collect your details.`
}

const getMobileHint = (isAdult, isSharedPhone) => {
  if (isAdult) return 'A verifier may call them during verification.'
  return isSharedPhone ? 'Same as yours.' : 'A different number from yours. We’ll send the OTP here.'
}

const Consent = () => {
  const navigate = useNavigate()
  const { about, consent, mobile, status } = useStudent()
  const { values, handleChange, field, choiceField } = useFormValues(consent)
  const [otp, setOtp] = useState('')
  // The number the last code went to.
  const [codeSentTo, setCodeSentTo] = useState('')
  const resend = useCountdown(0)
  const [sendGuardianOtp, sending] = useSendGuardianOtpMutation()
  const [saveConsent] = useSaveConsentMutation()
  const [typedName, setTypedName] = useState('')
  const [hasAgreed, setHasAgreed] = useState(false)
  const [hasGuardianAgreed, setHasGuardianAgreed] = useState(false)

  // Date of birth and the guardian's number decide which kind of consent is needed.
  const age = getAge(values.dateOfBirth)
  const isAdult = age !== null && age >= 18
  const isSharedPhone =
    !isAdult && isMobile(values.guardianMobile) && mobileDigits(values.guardianMobile) === mobile
  const guardianName = `${values.guardianFirstName} ${values.guardianLastName}`.trim()

  const dateError = values.dateOfBirth.length >= 10 && age === null ? DATE_ERROR : ''
  const hasDetails =
    age !== null && Boolean(guardianName && values.relationship) && isMobile(values.guardianMobile)
  const isNameMatching = typedName.trim().toLowerCase() === guardianName.toLowerCase()
  const isCodeSent = codeSentTo === mobileDigits(values.guardianMobile)
  const isOtpAccepted =
    isCodeSent && isOtpComplete(otp) && (!isSharedPhone || (isNameMatching && hasGuardianAgreed))

  const getBlockedReason = () => {
    if (!hasDetails) return 'Check the date of birth, guardian’s name, relationship and guardian’s mobile.'
    if (!values.photo) return 'Choose whether sponsors can see the photo.'
    if (isAdult) return hasAgreed ? '' : 'Tick the box to give your consent.'
    if (isOtpAccepted) return ''
    if (!isCodeSent) return 'Send the OTP to your guardian, then enter it here.'
    return isSharedPhone
      ? 'The guardian must type their name, tick the declaration and enter the 6-digit OTP.'
      : 'Enter the 6-digit OTP sent to your guardian.'
  }

  const handleDetailsChange = (event) => {
    handleChange(event)
    // Consent belongs to the details it was given for, so changing them starts it again.
    setOtp('')
    setHasAgreed(false)
    setHasGuardianAgreed(false)
  }
  const detailField = (name) => ({ ...field(name), onChange: handleDetailsChange })

  const handleSendCode = async () => {
    const sentTo = mobileDigits(values.guardianMobile)
    const { error } = await sendGuardianOtp({ mobile: sentTo })
    if (error) return
    setOtp('')
    setCodeSentTo(sentTo)
    resend.restart(RESEND_WAIT)
  }

  const handleSubmit = async () => {
    await saveConsent({
      ...fromConsent(values),
      ...(isAdult ? { selfConsent: hasAgreed } : { otp }),
      ...(isSharedPhone && { typedName: typedName.trim(), declaration: hasGuardianAgreed }),
    }).unwrap()
    navigate(getPathAfterSaving(status, '/student/about-you'))
  }

  const guardianMobile = isMobile(values.guardianMobile) ? formatMobile(values.guardianMobile) : ''
  const otpRecipient =
    [isSharedPhone ? '' : guardianName, guardianMobile].filter(Boolean).join(' · ') || 'your guardian'

  const getSubmitLabel = () => {
    if (isAdult) return 'Give consent and continue'
    return isSharedPhone ? 'Verify and give consent' : 'Verify guardian OTP'
  }

  return (
    <ScreenCard
      title={isAdult ? 'Your consent' : 'Your guardian’s approval'}
      description={getIntro(age, isAdult, isSharedPhone)}
      onSubmit={handleSubmit}
      blockedReason={getBlockedReason()}
      actions={
        <>
          <Button to="/student/application" variant="text">
            Finish later
          </Button>
          <Button type="submit">{getSubmitLabel()}</Button>
        </>
      }
    >
      <SectionHeading number={1}>You and your guardian</SectionHeading>

      <FieldGrid>
        <FormInput
          {...detailField('dateOfBirth')}
          label="Your date of birth"
          placeholder="DD/MM/YYYY"
          inputMode="numeric"
          required
          hint="As on your Class 10 certificate. Decides who gives consent."
          error={dateError}
        />
      </FieldGrid>

      <FieldGrid>
        <FormInput {...detailField('guardianFirstName')} label="Guardian’s first name" required />
        <FormInput {...detailField('guardianLastName')} label="Guardian’s last name" required />
        <FormSelect
          {...detailField('relationship')}
          label="Relationship"
          options={Object.keys(relationshipCodes)}
          placeholder="Choose…"
          required
        />
        <FormInput
          {...detailField('guardianMobile')}
          label="Guardian’s mobile"
          type="tel"
          required
          hint={getMobileHint(isAdult, isSharedPhone)}
        />
      </FieldGrid>

      {isSharedPhone && (
        <Notice tone="warning">
          <strong>Please hand the phone to your guardian for the next part.</strong> The OTP goes to this
          number. A verifier will also call your guardian to confirm before your application is approved.
        </Notice>
      )}

      <SectionHeading number={2}>What sponsors will see</SectionHeading>

      <SponsorVisibility publicName={getPublicName(about)} />

      <PillGroup
        label={
          isAdult
            ? 'Can sponsors see your photo?'
            : `Can sponsors see ${about.firstName}’s photo? (guardian decides)`
        }
        options={photoChoices}
        {...choiceField('photo')}
      />

      {isAdult ? (
        <FormCheckbox
          label="I am 18 or older. I have read what sponsors will see and I agree to Sikshit Bharat using my details to verify my need and match me with sponsors."
          checked={hasAgreed}
          onChange={(event) => setHasAgreed(event.target.checked)}
        />
      ) : (
        <>
          <SectionHeading number={3}>
            {isSharedPhone ? 'Guardian’s declaration and OTP' : 'Guardian’s OTP'}
          </SectionHeading>

          {isSharedPhone && (
            <>
              <FormInput
                name="typedName"
                label="Guardian types their full name"
                autoComplete="off"
                value={typedName}
                onChange={(event) => setTypedName(event.target.value)}
                error={typedName && !isNameMatching ? `Must match the name above (${guardianName}).` : ''}
              />
              <FormCheckbox
                label={`I, the guardian named above, am ${about.firstName}’s ${
                  ['', 'Other'].includes(values.relationship) ? 'guardian' : values.relationship.toLowerCase()
                }. I have read what sponsors will see and I agree to Sikshit Bharat using ${about.firstName}’s details to verify the need and find sponsors.`}
                checked={hasGuardianAgreed}
                onChange={(event) => setHasGuardianAgreed(event.target.checked)}
              />
            </>
          )}

          <div className="flex flex-col gap-2">
            <OtpInput
              label={`OTP ${isCodeSent ? 'sent to' : 'for'} ${otpRecipient}`}
              value={otp}
              onChange={setOtp}
            />
            <div className="flex flex-wrap items-center justify-between gap-x-3 text-[13px] text-student-muted">
              <span role="status">{isCodeSent && 'The code works for 5 minutes.'}</span>
              {isCodeSent && resend.remaining > 0 ? (
                <span>Resend in {resend.label}</span>
              ) : (
                <Button variant="link" disabled={!hasDetails || sending.isLoading} onClick={handleSendCode}>
                  {isCodeSent ? 'Resend OTP' : 'Send OTP'}
                </Button>
              )}
            </div>
            <ErrorNotice error={sending.error} />
          </div>

          {!isSharedPhone && <SmallText>Steps 2–7 open as soon as the OTP is verified.</SmallText>}
        </>
      )}
    </ScreenCard>
  )
}

export default Consent
