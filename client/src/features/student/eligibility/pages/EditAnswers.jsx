import { useDispatch, useSelector } from 'react-redux'
import { useLocation, useNavigate } from 'react-router-dom'
import EligibilityFields from '@/features/student/eligibility/components/eligibilityFields'
import { Button, ScreenCard } from '@/shared/components/common'
import useFormValues from '@/features/student/hooks/useFormValues'
import { checkEligibility, hasAnswers } from '@/features/student/lib/eligibility'
import { saveSection, selectStudent } from '@/features/student/slice'

// The eligibility answers for a signed-in student; the check itself is only for signing up.
// Opened from the waitlist, or from a step that passes its own path as `returnPath`.
const EditAnswers = () => {
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const { state } = useLocation()
  const { eligibility } = useSelector(selectStudent)
  const { values, handleChange, setValue } = useFormValues(eligibility)
  const { errors, isEligible, institutes } = checkEligibility(values)

  const isAnswered = hasAnswers(values)

  const getBlockedReason = () => {
    if (!isAnswered) return 'Answer every question, including your class and exam.'
    return isEligible ? '' : 'You can’t apply with these answers. Check the ones marked in red.'
  }

  // A step without answers would only send the student back here.
  const getCancelPath = () => {
    if (!hasAnswers(eligibility)) return '/student/home'
    return state?.returnPath ?? '/student/waitlist'
  }

  const handleSubmit = () => {
    // Marks typed by hand are no longer the ones DigiLocker verified.
    const digilocker = eligibility.digilocker && values.class10 === eligibility.class10
    const isWaitlisted = eligibility.isWaitlisted && institutes === 0
    dispatch(saveSection({ section: 'eligibility', values: { ...values, digilocker, isWaitlisted } }))
    navigate(state?.returnPath ?? (institutes > 0 ? '/student/application' : '/student/waitlist'))
  }

  return (
    <ScreenCard
      title={hasAnswers(eligibility) ? 'Change your answers' : 'Your eligibility answers'}
      description="Your application uses these answers."
      onSubmit={handleSubmit}
      blockedReason={getBlockedReason()}
      actions={
        <>
          <Button to={getCancelPath()} variant="text">
            Cancel
          </Button>
          <Button type="submit">Save answers</Button>
        </>
      }
    >
      <EligibilityFields
        values={values}
        errors={isAnswered ? errors : undefined}
        setValue={setValue}
        onChange={handleChange}
      />
    </ScreenCard>
  )
}

export default EditAnswers
