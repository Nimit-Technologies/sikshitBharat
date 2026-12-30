import { useDispatch } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import StepList from '@/features/student/application/components/stepList'
import { Button, Notice, ScreenCard, SmallText } from '@/shared/components/common'
import { Panel } from '@/features/student/components/common'
import { ACADEMIC_YEAR } from '@/features/student/application/data/steps'
import { resetProgress } from '@/features/student/slice'

const DraftExpired = () => {
  const navigate = useNavigate()
  const dispatch = useDispatch()

  const handleStart = () => {
    dispatch(resetProgress())
    navigate('/student/consent')
  }

  return (
    <ScreenCard
      title="Your draft has expired"
      description={`You did not submit within 30 days, so this draft was closed on 14 Feb 2027. Start a new draft to apply for ${ACADEMIC_YEAR}.`}
      actions={
        <>
          <Button to="/student/home" variant="text">
            Exit
          </Button>
          <Button onClick={handleStart}>Start a new draft</Button>
        </>
      }
    >
      <StepList getStatus={() => ({ tone: 'neutral', label: 'Expired' })} />

      <Notice tone="caution">
        We sent an SMS reminder on 11 Feb. An expired draft cannot be reopened or submitted.
      </Notice>

      <Panel title="What a new draft needs" tone="muted">
        <SmallText>
          Your guardian gives consent again in step 1. The new draft is kept for 30 days from today.
        </SmallText>
      </Panel>
    </ScreenCard>
  )
}

export default DraftExpired
