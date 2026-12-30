import { useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import { Button, Notice, ScreenCard, SmallText } from '@/shared/components/common'
import { Panel, PanelRow } from '@/features/student/components/common'
import { FormTextarea } from '@/features/student/components/form'
import { useReplyToVerifierMutation } from '@/features/student/api'
import { getRequestedItem } from '@/features/student/data/documents'
import { getTimeline } from '@/features/student/data/statuses'
import useStudent from '@/features/student/hooks/useStudent'
import { formatDay } from '@/features/student/lib/format'
import { getInfoRequest } from '@/features/student/lib/mappers'
import { getStatusPath } from '@/features/student/lib/paths'

const textStyles = { done: 'text-student-ink', current: 'font-semibold text-student-ink' }
const dotStyles = { done: 'bg-student-success', current: 'bg-amber-700' }

const Timeline = ({ application }) => (
  <Panel>
    <ol className="flex flex-col gap-3">
      {getTimeline(application).map(({ label, date, state }) => (
        <li
          key={label}
          aria-current={state === 'current' ? 'step' : undefined}
          className="flex items-center justify-between py-1.5"
        >
          <span className={`flex items-center gap-2.5 text-sm ${textStyles[state] ?? 'text-gray-500'}`}>
            <span
              aria-hidden="true"
              className={`size-2.5 rounded-full ${dotStyles[state] ?? 'bg-gray-300'}`}
            />
            {label}
          </span>
          <span className="text-[13px] text-student-muted">
            {state === 'current' ? 'Now' : formatDay(date)}
          </span>
        </li>
      ))}
    </ol>
  </Panel>
)

// Where a submitted application stands, and the verifier's request when there is one.
const InfoRequested = () => {
  const navigate = useNavigate()
  const { application, status, isSubmitted } = useStudent()
  const [reply, setReply] = useState('')
  const [replyToVerifier] = useReplyToVerifierMutation()
  const request = status === 'INFO_REQUESTED' && getInfoRequest(application)

  if (!isSubmitted) return <Navigate to={getStatusPath(status)} replace />

  if (!request) {
    return (
      <ScreenCard
        title="Your application"
        description="Here is where your application stands."
        actions={<Button to="/student/review">View my application</Button>}
      >
        <Timeline application={application} />
        {status === 'SUBMITTED' && (
          <Notice>A verifier checks your details and may call you and your guardian.</Notice>
        )}
      </ScreenCard>
    )
  }

  const handleSubmit = async () => {
    await replyToVerifier({ reply }).unwrap()
    navigate('/student/home')
  }

  return (
    <ScreenCard
      title="More information needed"
      description="Your verifier needs something fixed before they can recommend you."
      onSubmit={handleSubmit}
      actions={
        <>
          <Button to="/student/review" variant="text">
            View my application
          </Button>
          <Button type="submit">Resubmit to verifier</Button>
        </>
      }
    >
      <Timeline application={application} />

      <Notice tone="warning">
        <strong>Verifier message:</strong> {request.message}
      </Notice>

      <Panel title="To fix">
        {request.items.map((item) => {
          const { label, path } = getRequestedItem(item)
          return (
            <PanelRow key={item} title={label} detail="Requested by verifier">
              <Button to={path} variant="link">
                Fix now
              </Button>
            </PanelRow>
          )
        })}
        <SmallText>Only the items above can be changed. Everything else stays locked.</SmallText>
      </Panel>

      <FormTextarea
        name="reply"
        label="Your reply"
        required
        maxLength={1000}
        value={reply}
        onChange={(event) => setReply(event.target.value)}
      />
    </ScreenCard>
  )
}

export default InfoRequested
