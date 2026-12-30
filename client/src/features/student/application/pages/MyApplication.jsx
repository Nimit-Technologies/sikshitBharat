import { Navigate, useNavigate } from 'react-router-dom'
import StepList from '@/features/student/application/components/stepList'
import { Button, Notice, ScreenCard, SmallText } from '@/shared/components/common'
import { Panel } from '@/features/student/components/common'
import { applicationSteps } from '@/features/student/application/data/steps'
import useStartApplication from '@/features/student/application/hooks/useStartApplication'
import useStudent from '@/features/student/hooks/useStudent'
import { formatDate, getAcademicYear } from '@/features/student/lib/format'

const MyApplication = () => {
  const navigate = useNavigate()
  const start = useStartApplication()
  const { application, status, isSubmitted, academicYear, completedSteps } = useStudent()
  const hasConsent = completedSteps.includes(1)
  const nextStep = applicationSteps.find(({ id }) => !completedSteps.includes(id)) ?? applicationSteps.at(-1)

  if (status === 'EXPIRED') return <Navigate to="/student/draft-expired" replace />

  // An application that ended in an earlier year makes room for a new one.
  const canStart =
    !application ||
    (['REJECTED', 'COMPLETED', 'DROPPED'].includes(status) && academicYear !== getAcademicYear())

  const getStatus = (id) => {
    if (completedSteps.includes(id)) return { tone: 'success', label: 'Done' }
    if (id === nextStep.id) return { tone: 'info', label: hasConsent ? 'Next' : 'Start here' }
    return hasConsent ? null : { tone: 'neutral', label: 'Locked' }
  }

  const getActionLabel = () => {
    if (canStart && application) return `Apply for ${getAcademicYear()}`
    if (isSubmitted) return 'View my application'
    return `${hasConsent ? 'Continue' : 'Start'}: ${nextStep.label}`
  }

  return (
    <ScreenCard
      title={`Your application for ${academicYear}`}
      description={
        hasConsent
          ? 'Fill in the steps in any order, then review and submit.'
          : 'First, your parent or guardian approves. We ask for nothing else about you until then.'
      }
      onSubmit={canStart ? start : () => navigate(nextStep.path)}
      actions={
        <>
          <Button to="/student/home" variant="text">
            Save and exit
          </Button>
          <Button type="submit">{getActionLabel()}</Button>
        </>
      }
    >
      <StepList getStatus={getStatus} />

      {!isSubmitted && (
        <Notice>
          {application
            ? `Each step you save is kept until ${formatDate(application.draftExpiresAt)}. Submit before then. A half-filled page is kept only in this browser tab.`
            : 'Each step you save is kept for 30 days, so you can come back and finish later.'}
        </Notice>
      )}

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
