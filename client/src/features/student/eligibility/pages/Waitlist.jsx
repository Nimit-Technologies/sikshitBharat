import { Navigate } from 'react-router-dom'
import { Button, Notice, ScreenCard, SmallText } from '@/shared/components/common'
import { Badge, Panel } from '@/features/student/components/common'
import { formatMobile } from '@/shared/lib/mobile'
import useLogOut from '@/features/auth/hooks/useLogOut'
import useStudent from '@/features/student/hooks/useStudent'

const Waitlist = () => {
  const logOut = useLogOut('/student')
  const { eligibility, isWaitlisted, mobile, email } = useStudent()
  const { exam, state } = eligibility

  if (!isWaitlisted) return <Navigate to="/student/home" replace />

  return (
    <ScreenCard
      title="You’re on the waitlist"
      description={`We’ll tell you as soon as an approved ${exam} institute is added in ${state}.`}
      actions={
        <>
          <Button to="/student/edit-answers" variant="outline">
            Change my answers
          </Button>
          <Button variant="text" onClick={logOut}>
            Log out
          </Button>
          <Button to="/student/application">Request an institute instead</Button>
        </>
      }
    >
      <Panel title="Your waitlist" tone="muted" aside={<Badge tone="warning">Waiting</Badge>}>
        <p className="text-sm leading-normal">
          {exam} · {state}
        </p>
        <SmallText>
          We’ll send an SMS to {formatMobile(mobile)} and an email to {email}.
        </SmallText>
      </Panel>

      <Panel title="What happens next">
        <ol className="flex list-decimal flex-col gap-1.5 pl-[18px] text-sm leading-[1.45] text-gray-800">
          <li>When an institute is added, log in and start your application.</li>
          <li>Your eligibility answers are kept, so you won’t enter them again.</li>
          <li>Know a coaching institute near you? Request it, and we’ll contact it.</li>
        </ol>
      </Panel>

      <Notice>Your waitlist place stays until an institute is added for your exam and state.</Notice>
    </ScreenCard>
  )
}

export default Waitlist
