import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import EligibilityFields from '@/features/student/eligibility/components/eligibilityFields'
import { Button, Notice, ScreenCard } from '@/shared/components/common'
import useFormValues from '@/features/student/hooks/useFormValues'
import { checkEligibility, hasAnswers } from '@/features/student/lib/eligibility'
import { saveSection, selectStudent } from '@/features/student/slice'

const Eligibility = () => {
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const { eligibility } = useSelector(selectStudent)
  const { values, handleChange, setValue } = useFormValues(eligibility)
  const { isEligible, institutes } = checkEligibility(values)

  const handleSubmit = () => {
    dispatch(saveSection({ section: 'eligibility', values: { ...values, isWaitlisted: false } }))
    if (!isEligible) navigate('/student/not-eligible')
    else if (institutes > 0) navigate('/student/sign-in', { state: { isEligible } })
    else navigate('/student/no-institute')
  }

  return (
    <ScreenCard
      title="Check if you can apply"
      description="Five quick questions. Nothing is saved until you sign up."
      onSubmit={handleSubmit}
      blockedReason={hasAnswers(values) ? '' : 'Answer every question, including your class and exam.'}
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
      <EligibilityFields values={values} setValue={setValue} onChange={handleChange} />

      {isEligible && institutes > 0 && (
        <Notice tone="success">
          <strong>You can apply.</strong> {institutes} approved {values.exam} institutes in {values.state}.
        </Notice>
      )}
    </ScreenCard>
  )
}

export default Eligibility
