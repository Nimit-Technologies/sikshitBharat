import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import EligibilityFields from '@/features/student/eligibility/components/eligibilityFields'
import { Button, Notice, ScreenCard } from '@/shared/components/common'
import useFormValues from '@/features/student/hooks/useFormValues'
import useEligibilityCheck from '@/features/student/hooks/useEligibilityCheck'
import { useLazyCheckEligibilityQuery } from '@/features/student/api'
import { hasAnswers } from '@/features/student/lib/eligibility'
import { fromAnswers } from '@/features/student/lib/mappers'
import { saveAnswers, selectStudent } from '@/features/student/slice'

const Eligibility = () => {
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const { answers } = useSelector(selectStudent)
  const [checkEligibility] = useLazyCheckEligibilityQuery()
  const { values, handleChange, setValue } = useFormValues(answers)
  const { isEligible, institutes } = useEligibilityCheck(values)

  const handleSubmit = async () => {
    const { eligible, institutesAvailable } = await checkEligibility(fromAnswers(values), true).unwrap()
    dispatch(saveAnswers(values))
    if (!eligible) navigate('/student/not-eligible')
    else if (institutesAvailable > 0) navigate('/student/sign-in', { state: { isEligible: true } })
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
