import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import SponsorVisibility from '@/features/student/application/components/sponsorVisibility'
import { Button, Notice, ScreenCard, SmallText } from '@/shared/components/common'
import { Badge, Panel, SectionHeading } from '@/features/student/components/common'
import { FormCheckbox, FormInput, OtpInput } from '@/shared/components/form'
import { FieldGrid, FormSelect, PillGroup, UploadControl } from '@/features/student/components/form'
import { photoChoices, relationships } from '@/features/student/data/options'
import { sampleForms } from '@/features/student/data/sampleStudent'
import { selectAccount } from '@/features/auth/slice'
import useFormValues from '@/features/student/hooks/useFormValues'
import { formatMobile, isMobile, isOtpComplete, mobileDigits } from '@/shared/lib/mobile'
import { DATE_ERROR, getAge, getPublicName } from '@/features/student/lib/format'
import { completeStep, saveSection, selectStudent } from '@/features/student/slice'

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
  const dispatch = useDispatch()
  const account = useSelector(selectAccount)
  const { about, consent, documents } = useSelector(selectStudent)
  const { values, handleChange, field, choiceField } = useFormValues(consent)
  // Undefined until typed, so the design's sample value can show first.
  const [typedOtp, setTypedOtp] = useState()
  const [typedName, setTypedName] = useState(sampleForms.consent.typedName)
  const [hasAgreed, setHasAgreed] = useState(false)
  const [hasGuardianAgreed, setHasGuardianAgreed] = useState(sampleForms.consent.hasGuardianAgreed)
  const [signedForm, setSignedForm] = useState('')

  // Date of birth and the guardian's number decide which kind of consent is needed.
  const age = getAge(values.dateOfBirth)
  const isAdult = age !== null && age >= 18
  const isSharedPhone = !isAdult && mobileDigits(values.guardianMobile) === mobileDigits(account.mobile)
  const guardianName = `${values.guardianFirstName} ${values.guardianLastName}`.trim()

  const otp = typedOtp ?? (isSharedPhone ? '' : sampleForms.consent.otp)
  const photo = values.photo || photoChoices[isSharedPhone ? 1 : 0]

  const dateError = values.dateOfBirth.length >= 10 && age === null ? DATE_ERROR : ''
  const hasDetails = age !== null && Boolean(guardianName) && isMobile(values.guardianMobile)
  const isNameMatching = typedName.trim().toLowerCase() === guardianName.toLowerCase()
  const isOtpAccepted = isOtpComplete(otp) && (!isSharedPhone || (isNameMatching && hasGuardianAgreed))

  const getBlockedReason = () => {
    if (!hasDetails) return 'Check the date of birth, guardian’s name and guardian’s mobile.'
    if (isAdult) return hasAgreed ? '' : 'Tick the box to give your consent.'
    if (isOtpAccepted || signedForm) return ''
    return isSharedPhone
      ? 'The guardian must type their name, tick the declaration and enter the 6-digit OTP, or upload the signed form.'
      : 'Enter the 6-digit OTP sent to your guardian, or upload the signed form.'
  }

  const handleDetailsChange = (event) => {
    handleChange(event)
    // Consent belongs to the details it was given for, so changing them starts it again.
    setTypedOtp(undefined)
    setHasAgreed(false)
    setSignedForm('')
  }
  const detailField = (name) => ({ ...field(name), onChange: handleDetailsChange })

  // TODO: send and check the guardian's OTP through the API.
  const handleSubmit = () => {
    const method = isAdult ? 'Given by student' : signedForm ? 'Signed form uploaded' : 'OTP verified'
    const { approvedOn } = sampleForms.consent
    dispatch(saveSection({ section: 'consent', values: { ...values, photo, method, approvedOn } }))
    if (signedForm) {
      const files = { ...documents.files, consentForm: signedForm }
      dispatch(saveSection({ section: 'documents', values: { files } }))
    }
    dispatch(completeStep(1))
    navigate('/student/about-you')
  }

  const getSubmitLabel = () => {
    if (isAdult) return 'Give consent and continue'
    if (signedForm) return 'Save and continue'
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
        <FormSelect {...detailField('relationship')} label="Relationship" options={relationships} />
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
        value={photo}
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
                  values.relationship === 'Other' ? 'guardian' : values.relationship.toLowerCase()
                }. I have read what sponsors will see and I agree to Sikshit Bharat using ${about.firstName}’s details to verify the need and find sponsors.`}
                checked={hasGuardianAgreed}
                onChange={(event) => setHasGuardianAgreed(event.target.checked)}
              />
            </>
          )}

          <div className="flex flex-col gap-2">
            <OtpInput
              label={`OTP sent to ${isSharedPhone ? formatMobile(values.guardianMobile) : `${guardianName} (${formatMobile(values.guardianMobile)})`}`}
              value={otp}
              onChange={setTypedOtp}
            />
            {!isSharedPhone && (
              <div className="flex items-center justify-between gap-3 text-[13px] text-student-muted">
                <span>We also sent your guardian this consent text by SMS.</span>
                <Button variant="link" className="font-normal" onClick={() => setTypedOtp('')}>
                  Resend OTP
                </Button>
              </div>
            )}
          </div>

          <Panel title="Paper form instead" tone="dashed" aside={<Badge>Only if OTP is not possible</Badge>}>
            <SmallText>
              {isSharedPhone
                ? 'Download the form, get it signed by your guardian, then upload it. PDF, JPG or PNG, up to 5 MB.'
                : 'If your guardian cannot get the OTP (no phone, no signal), download the form, get it signed by your guardian, then upload it. The verifier will call your guardian to confirm. PDF, JPG or PNG, up to 5 MB.'}
            </SmallText>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {/* TODO: link the consent form PDF. */}
              <Button
                variant="outline"
                className="px-3.5 py-2.5 text-sm disabled:cursor-default disabled:opacity-100"
                disabled
              >
                Download form
              </Button>
              <UploadControl
                layout="button"
                label={signedForm ? 'Replace signed form' : 'Upload signed form'}
                onSelect={(file) => setSignedForm(file.name)}
              />
            </div>

            {signedForm && <SmallText>Uploaded: {signedForm}</SmallText>}
          </Panel>

          {!isSharedPhone && (
            <SmallText>
              Steps 2–7 open as soon as the OTP is verified or the signed form is uploaded.
            </SmallText>
          )}
        </>
      )}
    </ScreenCard>
  )
}

export default Consent
