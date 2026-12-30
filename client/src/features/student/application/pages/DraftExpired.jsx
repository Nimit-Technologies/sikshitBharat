import { Navigate } from 'react-router-dom'
import StepList from '@/features/student/application/components/stepList'
import { Button, Notice, ScreenCard, SmallText } from '@/shared/components/common'
import { Panel } from '@/features/student/components/common'
import useStartApplication from '@/features/student/application/hooks/useStartApplication'
import useStudent from '@/features/student/hooks/useStudent'
import { formatDate, getAcademicYear } from '@/features/student/lib/format'

const DraftExpired = () => {
  const start = useStartApplication()
  const { application, status } = useStudent()

  // Starting a new draft changes the status while this page is still open: go on to step 1.
  if (status === 'DRAFT') return <Navigate to="/student/consent" replace />
  if (status !== 'EXPIRED') return <Navigate to="/student/application" replace />

  return (
    <ScreenCard
      title="Your draft has expired"
      description={`You did not submit within 30 days, so this draft was closed on ${formatDate(application.draftExpiresAt)}. Start a new draft to apply for ${getAcademicYear()}.`}
      onSubmit={start}
      actions={
        <>
          <Button to="/student/home" variant="text">
            Exit
          </Button>
          <Button type="submit">Start a new draft</Button>
        </>
      }
    >
      <StepList getStatus={() => ({ tone: 'neutral', label: 'Expired' })} />

      <Notice tone="caution">An expired draft cannot be reopened or submitted.</Notice>

      <Panel title="What a new draft needs" tone="muted">
        <SmallText>
          Your guardian gives consent again in step 1. The new draft is kept for 30 days from today.
        </SmallText>
      </Panel>
    </ScreenCard>
  )
}

export default DraftExpired
