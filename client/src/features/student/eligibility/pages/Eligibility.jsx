import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import EligibilityFields from '@/features/student/eligibility/components/eligibilityFields'
import { Button, Notice, ScreenCard, SmallText } from '@/shared/components/common'
import { DigilockerButton, Panel } from '@/features/student/components/common'
import useFormValues from '@/features/student/hooks/useFormValues'
import { checkEligibility } from '@/features/student/lib/eligibility'
import { saveSection, selectStudent } from '@/features/student/slice'

const Eligibility = () => {
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const { eligibility } = useSelector(selectStudent)
  const { values, handleChange, setValue } = useFormValues(eligibility)
  const [isFetched, setIsFetched] = useState(false)
  const { isEligible, institutes } = checkEligibility(values)

  const handleSubmit = () => {
    dispatch(saveSection({ section: 'eligibility', values }))
    if (!isEligible) navigate('/student/not-eligible')
    else navigate(institutes > 0 ? '/student/sign-in' : '/student/no-institute')
  }

  // TODO: fetch the marks from DigiLocker through the API.
  const handleFetch = () => {
    setIsFetched(true)
    setValue('digilocker', true)
  }

  return (
    <ScreenCard
      title="Check if you can apply"
      description="Five quick questions. Nothing is saved until you sign up."
      onSubmit={handleSubmit}
      actions={
        <>
          <Button to="/student" variant="text">
            Back
          </Button>
          <Button type="submit">
            {isEligible && institutes > 0 ? 'Sign up to apply' : 'Check my answers'}
          </Button>
        </>
      }
    >
      <EligibilityFields
        values={values}
        setValue={setValue}
        onChange={(event) => {
          handleChange(event)
          // Marks typed by hand are no longer the ones DigiLocker verified.
          if (event.target.name === 'class10') {
            setIsFetched(false)
            setValue('digilocker', false)
          }
        }}
      />

      <Panel
        title="Faster: use DigiLocker"
        tone="muted"
        aside={<DigilockerButton isFetched={isFetched} onFetch={handleFetch} />}
      >
        <SmallText>
          Sign in to DigiLocker to fill your Class 10 marks from your CBSE or state board marksheet. Your
          marks are then verified now, not after you apply.
        </SmallText>
      </Panel>

      {isEligible && institutes > 0 && (
        <Notice tone="success">
          <strong>You can apply.</strong> {institutes} approved {values.exam} institutes in {values.state}.
        </Notice>
      )}
    </ScreenCard>
  )
}

export default Eligibility
