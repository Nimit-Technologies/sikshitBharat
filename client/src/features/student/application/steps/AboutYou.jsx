import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { Button, ScreenCard } from '@/shared/components/common'
import { PanelRow, SectionHeading } from '@/features/student/components/common'
import { FormInput } from '@/shared/components/form'
import { FieldGrid, FormSelect, PillGroup } from '@/features/student/components/form'
import { casteCodes, genderCodes } from '@/features/student/data/options'
import { useSaveAboutMutation } from '@/features/student/api'
import useStudent from '@/features/student/hooks/useStudent'
import useFormValues from '@/features/student/hooks/useFormValues'
import { formatMobile, isMobile, MOBILE_ERROR, mobileDigits } from '@/shared/lib/mobile'
import { fromAbout } from '@/features/student/lib/mappers'
import { getPathAfterSaving } from '@/features/student/lib/paths'
import { selectStudent, setUnfinishedAbout } from '@/features/student/slice'

const getAlternateMobileError = (value, mobile, consent) => {
  if (!value) return ''
  if (!isMobile(value)) return MOBILE_ERROR

  const taken = [mobile, consent.guardianMobile].map(mobileDigits)
  return taken.includes(mobileDigits(value)) ? 'This number is already used by you or your guardian.' : ''
}

const AboutYou = () => {
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const { eligibility, consent, about, mobile, email, status } = useStudent()
  const { unfinishedAbout } = useSelector(selectStudent)
  const { values, field, choiceField } = useFormValues(unfinishedAbout ?? about)
  const [saveAbout] = useSaveAboutMutation()

  const alternateMobileError = getAlternateMobileError(values.alternateMobile, mobile, consent)

  const handleSubmit = async () => {
    await saveAbout(fromAbout(values)).unwrap()
    dispatch(setUnfinishedAbout(null))
    navigate(getPathAfterSaving(status, '/student/school'))
  }

  // The server only takes a complete step, so a half-filled one waits in this browser tab.
  const handleSaveDraft = () => {
    dispatch(setUnfinishedAbout(values))
    navigate('/student/application')
  }

  return (
    <ScreenCard
      title="About you"
      description="Use your name exactly as on your Class 10 certificate. Only your state and district are shown to sponsors."
      onSubmit={handleSubmit}
      blockedReason={values.gender ? alternateMobileError : 'Choose a gender.'}
      actions={
        <>
          <Button variant="text" onClick={handleSaveDraft}>
            Save draft and exit
          </Button>
          <Button type="submit">Save and continue</Button>
        </>
      }
    >
      <SectionHeading number={1}>Personal</SectionHeading>

      <FieldGrid>
        <FormInput {...field('firstName')} label="First name" required />
        <FormInput {...field('lastName')} label="Last name" required />
        <FormInput {...field('middleName')} label="Middle name (optional)" />
        <FormInput
          name="dateOfBirth"
          label="Date of birth"
          value={consent.dateOfBirth}
          readOnly
          hint="From step 1."
        />
      </FieldGrid>

      <PillGroup label="Gender" options={Object.keys(genderCodes)} {...choiceField('gender')} />

      <FieldGrid>
        <FormSelect
          {...field('caste')}
          label="Caste category (optional)"
          options={Object.keys(casteCodes)}
          placeholder="Choose…"
        />
        <FormInput
          name="studentType"
          label="Student type"
          value={eligibility.studentClass}
          readOnly
          hint="From your eligibility check."
        />
        <FormInput
          name="income"
          label="Family income per year"
          value={eligibility.income}
          readOnly
          hint="From your eligibility check. Shown to sponsors as a band."
        />
        <FormInput
          name="passingYear"
          label="Class 12 passing year (droppers only)"
          placeholder="Hidden for Class 11 and 12"
          value={eligibility.studentClass === 'Dropper' ? eligibility.passingYear : ''}
          readOnly
        />
      </FieldGrid>

      <SectionHeading number={2}>Contact</SectionHeading>

      <FieldGrid>
        <FormInput
          name="mobile"
          label="Mobile number"
          value={formatMobile(mobile)}
          readOnly
          hint="Verified by OTP at sign-up."
        />
        <FormInput name="email" label="Email" value={email} readOnly hint="From your Google sign-in." />
      </FieldGrid>

      <FormInput
        {...field('alternateMobile')}
        label="Alternate mobile (optional)"
        type="tel"
        placeholder="10-digit number"
        hint="Must be different from your mobile and your guardian’s mobile."
        error={alternateMobileError}
      />

      <SectionHeading number={3}>Address</SectionHeading>

      <FormInput {...field('addressLine1')} label="Address line 1" required />

      <FieldGrid>
        <FormInput {...field('addressLine2')} label="Address line 2 (optional)" />
        <FormInput {...field('landmark')} label="Landmark (optional)" />
      </FieldGrid>

      <FieldGrid columns={3}>
        <FormInput
          name="state"
          label="State"
          value={eligibility.state}
          readOnly
          hint="From your eligibility check."
        />
        <FormInput {...field('district')} label="District" required />
        <FormInput {...field('city')} label="City / town / village" required />
      </FieldGrid>

      <FieldGrid>
        <FormInput
          {...field('pinCode')}
          label="PIN code"
          inputMode="numeric"
          pattern="[1-9][0-9]{5}"
          title="6 digits"
          required
          hint="6 digits, must match the district."
        />
        <FormInput name="country" label="Country" value="India" readOnly />
      </FieldGrid>

      <SectionHeading number={4}>More about your guardian</SectionHeading>

      <PanelRow
        title={`${consent.guardianFirstName} ${consent.guardianLastName} · ${consent.relationship} · ${formatMobile(consent.guardianMobile)}`}
      >
        <Button to="/student/consent" variant="link">
          From step 1
        </Button>
      </PanelRow>

      <FieldGrid columns={3}>
        <FormInput {...field('guardianEmail')} label="Guardian’s email (optional)" type="email" />
        <FormInput {...field('guardianOccupation')} label="Guardian’s occupation (optional)" />
        <FormInput
          {...field('guardianAadhaar')}
          label="Guardian’s Aadhaar last 4 digits (optional)"
          inputMode="numeric"
          pattern="[0-9]{4}"
          maxLength={4}
          title="Last 4 digits only"
        />
      </FieldGrid>
    </ScreenCard>
  )
}

export default AboutYou
