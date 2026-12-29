import { useSelector } from 'react-redux'
import StepList from '@/features/student/application/components/stepList'
import { Button, Notice, ScreenCard, SmallText } from '@/shared/components/common'
import { Panel } from '@/features/student/components/common'
import { ACADEMIC_YEAR, applicationSteps } from '@/features/student/application/data/steps'
import { selectStudent } from '@/features/student/slice'

const MyApplication = () => {
  const { completedSteps } = useSelector(selectStudent)
  const hasConsent = completedSteps.includes(1)
  const nextStep = applicationSteps.find(({ id }) => !completedSteps.includes(id)) ?? applicationSteps.at(-1)

  const getStatus = (id) => {
    if (completedSteps.includes(id)) return { tone: 'success', label: 'Done' }
    if (id === nextStep.id) return { tone: 'info', label: hasConsent ? 'Next' : 'Start here' }
    return hasConsent ? null : { tone: 'neutral', label: 'Locked' }
  }

  return (
    <ScreenCard
      title={`Your application for ${ACADEMIC_YEAR}`}
      description={
        hasConsent
          ? 'Fill in the steps in any order, then review and submit.'
          : 'First, your parent or guardian approves. We ask for nothing else about you until then.'
      }
      actions={
        <>
          <Button to="/student/home" variant="text">
            Save and exit
          </Button>
          <Button to={nextStep.path}>
            {hasConsent ? 'Continue' : 'Start'}: {nextStep.label}
          </Button>
        </>
      }
    >
      <StepList getStatus={getStatus} />

      <Notice>
        Each step you save is kept in this browser tab, even after a refresh. Closing the tab or logging out
        clears it.
      </Notice>

      {!hasConsent && (
        <Panel title="Have ready for step 1" tone="muted">
          <SmallText>
            Your guardian’s name and mobile, and your guardian next to you if you share a phone.
          </SmallText>
        </Panel>
      )}
    </ScreenCard>
  )
}

export default MyApplication
