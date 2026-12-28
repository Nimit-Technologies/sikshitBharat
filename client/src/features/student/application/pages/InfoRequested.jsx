import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Button, Notice, ScreenCard, SmallText } from '@/shared/components/common'
import { Panel, PanelRow } from '@/features/student/components/common'
import { FormTextarea } from '@/features/student/components/form'
import { sampleForms } from '@/features/student/data/sampleStudent'

const timeline = [
  { label: 'Submitted', date: '2 Jan', status: 'done' },
  { label: 'Under verification', date: '3 Jan', status: 'done' },
  { label: 'Info requested', date: 'Now', status: 'current' },
  { label: 'Verified' },
  { label: 'Listed for sponsors' },
  { label: 'Partly funded / Fully funded' },
  { label: 'Enrolled' },
]

const textStyles = { done: 'text-student-ink', current: 'font-semibold text-student-ink' }
const dotStyles = { done: 'bg-student-success', current: 'bg-amber-700' }

const InfoRequested = () => {
  const navigate = useNavigate()
  const [reply, setReply] = useState(sampleForms.verifierReply)

  // TODO: send the reply to the verifier through the API.
  const handleSubmit = () => navigate('/student/home')

  return (
    <ScreenCard
      title="More information needed"
      description="Your verifier needs one thing fixed before they can recommend you."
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
      <Panel>
        <ol className="flex flex-col gap-3">
          {timeline.map(({ label, date, status }) => (
            <li
              key={label}
              aria-current={status === 'current' ? 'step' : undefined}
              className="flex items-center justify-between py-1.5"
            >
              <span className={`flex items-center gap-2.5 text-sm ${textStyles[status] ?? 'text-gray-500'}`}>
                <span
                  aria-hidden="true"
                  className={`size-2.5 rounded-full ${dotStyles[status] ?? 'bg-gray-300'}`}
                />
                {label}
              </span>
              <span className="text-[13px] text-student-muted">{date}</span>
            </li>
          ))}
        </ol>
      </Panel>

      <Notice tone="warning">
        <strong>Verifier message:</strong> Your income certificate has expired. Please upload one issued after
        April 2026.
      </Notice>

      <Panel title="To fix">
        <PanelRow title="Income certificate" detail="Requested by verifier">
          <Button to="/student/income-proof" variant="link">
            Fix now
          </Button>
        </PanelRow>
        <SmallText>Only the items above can be changed. Everything else stays locked.</SmallText>
      </Panel>

      <FormTextarea
        name="reply"
        label="Your reply"
        required
        value={reply}
        onChange={(event) => setReply(event.target.value)}
      />
    </ScreenCard>
  )
}

export default InfoRequested
