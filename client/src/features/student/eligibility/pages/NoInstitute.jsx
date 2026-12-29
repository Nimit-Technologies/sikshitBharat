import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Navigate, useNavigate } from 'react-router-dom'
import EligibilitySummary from '@/features/student/eligibility/components/eligibilitySummary'
import { Button, Notice, ScreenCard } from '@/shared/components/common'
import { PillGroup } from '@/features/student/components/form'
import { hasAnswers } from '@/features/student/lib/eligibility'
import { saveSection, selectStudent } from '@/features/student/slice'

const REQUEST = 'Sign up and request my institute'
const NOTIFY = 'Tell me when one is added'

const NoInstitute = () => {
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const { eligibility } = useSelector(selectStudent)
  const [choice, setChoice] = useState(REQUEST)

  // Both choices need an account, so we know who to contact.
  const handleContinue = () => {
    dispatch(saveSection({ section: 'eligibility', values: { isWaitlisted: choice === NOTIFY } }))
    navigate('/student/sign-in', { state: { isEligible: true } })
  }

  // Opened by its address, without doing the check first.
  if (!hasAnswers(eligibility)) return <Navigate to="/student/eligibility" replace />

  return (
    <ScreenCard
      title="You’re eligible, but we have no institute near you yet"
      description={`There is no approved ${eligibility.exam} institute in ${eligibility.state} right now.`}
      actions={
        <>
          <Button to="/student/eligibility" variant="text">
            Back
          </Button>
          <Button onClick={handleContinue}>Continue</Button>
        </>
      }
    >
      <EligibilitySummary title="Your answers" answers={eligibility} />

      <PillGroup
        label="What would you like to do?"
        options={[REQUEST, NOTIFY]}
        value={choice}
        onChange={setChoice}
        hint="If you request your institute, we contact it and check its fee. You can submit your application only after it’s approved."
      />

      <Notice>Most requests are answered within 7 working days.</Notice>
    </ScreenCard>
  )
}

export default NoInstitute
