import { useSelector } from 'react-redux'
import { Navigate } from 'react-router-dom'
import EligibilityFields from '@/features/student/eligibility/components/eligibilityFields'
import { Button, Notice, ScreenCard } from '@/shared/components/common'
import { checkEligibility, hasAnswers } from '@/features/student/lib/eligibility'
import { selectStudent } from '@/features/student/slice'

const NotEligible = () => {
  const { eligibility } = useSelector(selectStudent)

  // Opened by its address, without doing the check first.
  if (!hasAnswers(eligibility)) return <Navigate to="/student/eligibility" replace />

  return (
    <ScreenCard
      title="You can’t apply right now"
      description="Here is what didn’t match. Check your answers if something is wrong."
      actions={
        <>
          <Button to="/" variant="text">
            Back to home
          </Button>
          <Button to="/student/eligibility">Change my answers</Button>
        </>
      }
    >
      <EligibilityFields values={eligibility} errors={checkEligibility(eligibility).errors} isReadOnly />

      <Notice tone="danger">
        You can’t create a student account with these answers. If something was wrong, change it and check
        again.
      </Notice>
    </ScreenCard>
  )
}

export default NotEligible
