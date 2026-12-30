import { useSelector } from 'react-redux'
import { useLocation, useNavigate } from 'react-router-dom'
import EligibilityFields from '@/features/student/eligibility/components/eligibilityFields'
import { Button, ScreenCard } from '@/shared/components/common'
import useFormValues from '@/features/student/hooks/useFormValues'
import useEligibilityCheck from '@/features/student/hooks/useEligibilityCheck'
import useStudent from '@/features/student/hooks/useStudent'
import { useJoinWaitlistMutation, useSaveEligibilityMutation } from '@/features/student/api'
import { hasAnswers } from '@/features/student/lib/eligibility'
import { fromAnswers } from '@/features/student/lib/mappers'
import { selectStudent } from '@/features/student/slice'

// The eligibility answers for a signed-in student; the check itself is only for signing up.
// Opened from the waitlist, or from a step that passes its own path as `returnPath`.
const EditAnswers = () => {
  const navigate = useNavigate()
  const { state } = useLocation()
  const { eligibility, mobile, isWaitlisted } = useStudent()
  // Answers from before signing up that could not be saved.
  const { answers } = useSelector(selectStudent)
  const { values, handleChange, setValue } = useFormValues(hasAnswers(eligibility) ? eligibility : answers)
  const { errors, isChecked, isEligible } = useEligibilityCheck(values)
  const [saveEligibility] = useSaveEligibilityMutation()
  const [joinWaitlist] = useJoinWaitlistMutation()

  const isAnswered = hasAnswers(values)

  const getBlockedReason = () => {
    if (!isAnswered) return 'Answer every question, including your class and exam.'
    return !isChecked || isEligible ? '' : 'You can’t apply with these answers. Check the ones marked in red.'
  }

  // A step without answers would only send the student back here.
  const getCancelPath = () => {
    if (!hasAnswers(eligibility)) return '/student/home'
    return state?.returnPath ?? (isWaitlisted ? '/student/waitlist' : '/student/home')
  }

  const handleSubmit = async () => {
    // The Terms were accepted on the sign-in screen.
    const { institutesAvailable } = await saveEligibility({
      ...fromAnswers(values),
      termsAccepted: true,
    }).unwrap()

    // A place on the waitlist is for one exam and state, so it moves with the answers.
    const staysWaitlisted = isWaitlisted && institutesAvailable === 0
    if (staysWaitlisted) await joinWaitlist().unwrap()

    if (state?.returnPath) navigate(state.returnPath)
    else if (!mobile) navigate('/student/verify-mobile')
    else navigate(staysWaitlisted ? '/student/waitlist' : '/student/application')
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
