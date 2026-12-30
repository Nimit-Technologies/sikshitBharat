import { Link, Navigate } from 'react-router-dom'
import { Button, Notice, ScreenCard, SmallText } from '@/shared/components/common'
import { Badge, Panel, PanelRow, ProgressBar } from '@/features/student/components/common'
import { FieldGrid } from '@/features/student/components/form'
import { useGetFundingQuery, useGetProgressQuery } from '@/features/student/api'
import { getBatchDetails } from '@/features/student/application/lib/application'
import useStudent from '@/features/student/hooks/useStudent'
import { formatDay, formatMonth, formatPaise } from '@/features/student/lib/format'
import { getStatusPath } from '@/features/student/lib/paths'
import { getDueDate, getPendingMonths } from '@/features/student/lib/progress'

const NoticeLink = (props) => <Link className="text-student-blue underline" {...props} />

// The one thing the student should do next, or where the application stands.
const NextTask = ({ student, pendingMonth }) => {
  const { status, isSubmitted, completedSteps } = student

  if (status === 'EXPIRED') {
    return (
      <Notice tone="warning">
        <strong>Your draft has expired.</strong>{' '}
        <NoticeLink to={getStatusPath(status)}>Start a new draft</NoticeLink>
      </Notice>
    )
  }
  if (!isSubmitted) {
    return (
      <Notice tone="warning">
        <strong>You haven’t submitted your application yet.</strong>{' '}
        <NoticeLink to="/student/application">
          {completedSteps.length > 0 ? 'Continue your application' : 'Start your application'}
        </NoticeLink>
      </Notice>
    )
  }
  if (status === 'INFO_REQUESTED') {
    return (
      <Notice tone="warning">
        <strong>Your verifier needs more information.</strong>{' '}
        <NoticeLink to={getStatusPath(status)}>See what to fix</NoticeLink>
      </Notice>
    )
  }
  if (pendingMonth) {
    return (
      <Notice>
        <strong>Next task:</strong> {formatMonth(pendingMonth)} progress update, due{' '}
        {formatDay(getDueDate(pendingMonth))}.{' '}
        <NoticeLink to={`/student/monthly-update?month=${pendingMonth}`}>Add it now</NoticeLink>
      </Notice>
    )
  }
  return (
    <Notice>
      <NoticeLink to={getStatusPath(status)}>See where your application stands</NoticeLink>
    </Notice>
  )
}

const InstalmentRow = ({ instalmentNo, amount, dueDate, payout }) => {
  const isPaid = payout?.status === 'PAID'
  return (
    <PanelRow
      title={`Instalment ${instalmentNo} · ${formatPaise(payout?.amount ?? amount)}`}
      detail={isPaid ? `Paid on ${formatDay(payout.updatedAt)}` : `Due ${formatDay(dueDate)}`}
    >
      <Badge tone={isPaid ? 'success' : 'warning'}>{isPaid ? 'Paid' : 'Waiting'}</Badge>
    </PanelRow>
  )
}

const StudentHome = () => {
  const student = useStudent()
  const { application, status, isWaitlisted } = student
  const isEnrolled = status === 'ENROLLED'
  const { data: funding } = useGetFundingQuery(undefined, { skip: !application })
  const { data: progress } = useGetProgressQuery(undefined, { skip: !isEnrolled })

  if (isWaitlisted && !application) return <Navigate to="/student/waitlist" replace />

  const hasNeed = Boolean(funding) && funding.verifiedNeed !== null
  const batch = application?.batch
  const verifiedDocuments = application?.documents.filter((document) => document.status === 'VERIFIED') ?? []
  const latest = progress?.entries.find(({ submittedAt }) => submittedAt)
  const pendingMonth = progress && getPendingMonths(batch, progress.entries)[0]
  const isSwitchPending = application?.examSwitchRequests.some((request) => request.status === 'PENDING')

  return (
    <ScreenCard
      title="Your dashboard"
      actions={isEnrolled && <Button to="/student/monthly-update">Update progress</Button>}
    >
      {isSwitchPending && (
        <Notice tone="warning">
          <strong>Switch requested.</strong> Your verifier will check your exam change.
        </Notice>
      )}

      <NextTask student={student} pendingMonth={pendingMonth} />

      {hasNeed ? (
        <>
          <Panel
            title="Your funding"
            aside={
              <span className="text-sm font-semibold">
                {formatPaise(funding.fundedAmount)} of {formatPaise(funding.verifiedNeed)}
              </span>
            }
          >
            <ProgressBar label="Amount funded" value={funding.fundedAmount} max={funding.verifiedNeed} />
            <SmallText>
              {formatPaise(funding.remaining)} still needed · money is paid directly to your institute
            </SmallText>
          </Panel>

          {funding.instalments.length > 0 && (
            <Panel title="Fee payments to your institute">
              {funding.instalments.map((instalment) => (
                <InstalmentRow key={instalment.id} {...instalment} />
              ))}
            </Panel>
          )}
        </>
      ) : (
        <Panel title="Your funding">
          <SmallText>Shows here once a verifier has confirmed your fee need.</SmallText>
        </Panel>
      )}

      {application && (
        <FieldGrid>
          {batch && (
            <Panel title={`${batch.course.institute.name}, ${batch.course.institute.address.city}`}>
              <SmallText>
                {batch.course.exam} {batch.course.name} · {getBatchDetails(batch)}
              </SmallText>
            </Panel>
          )}
          {isEnrolled && (
            <Panel
              title="Progress"
              aside={
                <Button to="/student/progress" variant="link" className="font-normal">
                  Open
                </Button>
              }
            >
              <SmallText>
                {latest
                  ? `Attendance ${Number(latest.attendancePct)}% · avg score ${Number(latest.avgScorePct)}% · ${latest.isLate ? 'late' : 'on time'}`
                  : 'No updates yet'}
              </SmallText>
            </Panel>
          )}
          <Panel title="Documents">
            <SmallText>
              {application.documents.length} uploaded · {verifiedDocuments.length} verified
            </SmallText>
          </Panel>
          <Panel title="Fee need">
            <SmallText>
              {hasNeed
                ? `${formatPaise(funding.verifiedNeed)} verified`
                : `${formatPaise(application.requestedNeed)} requested`}
            </SmallText>
          </Panel>
        </FieldGrid>
      )}
    </ScreenCard>
  )
}

export default StudentHome
