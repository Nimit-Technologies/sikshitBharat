import { useSelector } from 'react-redux'
import { Link, useLocation } from 'react-router-dom'
import { Button, Notice, ScreenCard, SmallText } from '@/shared/components/common'
import { Badge, Panel, PanelRow, ProgressBar } from '@/features/student/components/common'
import { FieldGrid } from '@/features/student/components/form'
import { funding, institute } from '@/features/student/data/sampleStudent'
import { formatRupees } from '@/features/student/lib/format'
import { selectStudent } from '@/features/student/slice'

const StudentHome = () => {
  const { eligibility, completedSteps } = useSelector(selectStudent)
  const { state } = useLocation()
  const { verifiedNeed, funded } = funding
  const isSubmitted = completedSteps.includes(7)

  return (
    <ScreenCard
      title="Your dashboard"
      actions={<Button to="/student/monthly-update">Update progress</Button>}
    >
      {state?.isSwitchRequested && (
        <Notice tone="warning">
          <strong>Switch requested.</strong> Your verifier will check your exam change.
        </Notice>
      )}

      {isSubmitted ? (
        <Notice>
          <strong>Next task:</strong> April progress update, due 7 May.{' '}
          <Link to="/student/monthly-update" className="text-student-blue underline">
            Add it now
          </Link>
        </Notice>
      ) : (
        <Notice tone="warning">
          <strong>You haven’t submitted your application yet.</strong>{' '}
          <Link to="/student/application" className="text-student-blue underline">
            {completedSteps.length > 0 ? 'Continue your application' : 'Start your application'}
          </Link>
        </Notice>
      )}

      <Panel
        title="Your funding"
        aside={
          <span className="text-sm font-semibold">
            {formatRupees(funded)} of {formatRupees(verifiedNeed)}
          </span>
        }
      >
        <ProgressBar label="Amount funded" value={funded} max={verifiedNeed} />
        <SmallText>
          {formatRupees(verifiedNeed - funded)} still needed · money is paid directly to your institute
        </SmallText>
      </Panel>

      <Panel title="Fee payments to your institute">
        <PanelRow title="Instalment 1 · ₹27,000" detail={`Paid to ${institute.name} on 12 Jan`}>
          <Badge tone="success">Paid</Badge>
        </PanelRow>
        <PanelRow title="Instalment 2 · ₹27,000" detail="Due 1 Mar · waiting for ₹13,000 more funding">
          <Badge tone="warning">Waiting</Badge>
        </PanelRow>
      </Panel>

      <FieldGrid>
        <Panel title={`${institute.name}, ${institute.city}`}>
          <SmallText>{eligibility.exam} 2027 Target · Jan 2027 batch · Kankarbagh</SmallText>
        </Panel>
        <Panel
          title="Progress"
          aside={
            <Button to="/student/progress" variant="link" className="font-normal">
              Open
            </Button>
          }
        >
          <SmallText>Attendance 86% · avg score 71% · on time</SmallText>
        </Panel>
        <Panel title="Documents">
          <SmallText>7 verified</SmallText>
        </Panel>
        <Panel title="Fee need">
          <SmallText>{formatRupees(verifiedNeed)} verified</SmallText>
        </Panel>
      </FieldGrid>
    </ScreenCard>
  )
}

export default StudentHome
