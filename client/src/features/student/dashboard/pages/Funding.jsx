import { Button, ErrorNotice, ScreenCard, SmallText } from '@/shared/components/common'
import { Badge, Panel, PanelRow, ProgressBar } from '@/features/student/components/common'
import { useGetFundingQuery, useSendThankYouMutation } from '@/features/student/api'
import useStudent from '@/features/student/hooks/useStudent'
import { formatDay, formatPaise } from '@/features/student/lib/format'

// Each note has its own request, so an error shows beside the note it belongs to.
const ThankYouNote = ({ amount, createdAt, thankYouNote }) => {
  const [sendThankYou, sending] = useSendThankYouMutation()
  const title = `For ${formatPaise(amount)} received on ${formatDay(createdAt)}`

  if (thankYouNote.status === 'SENT') {
    return (
      <PanelRow title={title} detail={`Sent on ${formatDay(thankYouNote.sentAt)}`}>
        <Badge tone="success">Sent</Badge>
      </PanelRow>
    )
  }

  return (
    <div className="flex flex-col gap-2.5 rounded-[10px] border border-blue-200 bg-student-tint-soft px-4 py-3.5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="text-sm font-semibold">{title}</div>
        <Badge tone="info">Ready to send</Badge>
      </div>

      <blockquote className="rounded-lg border border-student-line bg-white px-3.5 py-3 text-sm leading-[1.55] text-gray-800">
        “{thankYouNote.message}”
      </blockquote>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <span className="text-[13px] text-student-muted">
          The message is set by Sikshit Bharat and cannot be edited.
        </span>
        <Button
          className="min-h-11 w-full px-[18px] py-2.5 text-sm sm:w-auto desktop:min-h-0"
          disabled={sending.isLoading}
          onClick={() => sendThankYou(thankYouNote.id)}
        >
          Send thank you
        </Button>
      </div>
      <ErrorNotice error={sending.error} />
    </div>
  )
}

const Funding = () => {
  const { application } = useStudent()
  const { data, isLoading, error } = useGetFundingQuery(undefined, { skip: !application })

  // The need is known once a verifier has set it.
  if (!data || data.verifiedNeed === null) {
    const getText = () => {
      if (isLoading) return 'Loading your funding…'
      return error ? '' : 'Your funding shows here once a verifier has confirmed your fee need.'
    }
    return (
      <ScreenCard
        title="Your funding"
        description="Money is paid directly to your institute, never to you."
        actions={<Button to="/student/home">Back to home</Button>}
      >
        <SmallText>{getText()}</SmallText>
        <ErrorNotice error={error} />
      </ScreenCard>
    )
  }

  const { verifiedNeed, fundedAmount, remaining, received } = data
  const totals = [
    { label: 'Verified need', amount: verifiedNeed },
    { label: 'Funded', amount: fundedAmount },
    { label: 'Remaining', amount: remaining },
  ]
  const withNote = received.filter(({ thankYouNote }) => thankYouNote)

  return (
    <ScreenCard
      title="Your funding"
      description="Money is paid directly to your institute, never to you."
      actions={<Button to="/student/home">Back to home</Button>}
    >
      <Panel>
        <dl className="grid grid-cols-3 gap-2 sm:gap-3">
          {totals.map(({ label, amount }) => (
            <div key={label} className="flex flex-col-reverse items-center justify-end gap-0.5 text-center">
              <dt className="text-[13px] text-student-muted">{label}</dt>
              <dd className="text-[15px] font-bold min-[360px]:text-lg sm:text-xl">{formatPaise(amount)}</dd>
            </div>
          ))}
        </dl>
        <ProgressBar label="Amount funded" value={fundedAmount} max={verifiedNeed} />
      </Panel>

      <Panel title="Funding received">
        {received.map(({ id, amount, createdAt }) => (
          <PanelRow key={id} title={`${formatPaise(amount)} received`} detail={formatDay(createdAt)} />
        ))}
        {received.length === 0 && <SmallText>Nothing received yet.</SmallText>}
      </Panel>

      <Panel title="Thank-you notes">
        <SmallText>
          For each amount you receive, Sikshit Bharat writes a short thank-you message. Read it and click
          Send. We deliver it to the donor for you.
        </SmallText>
        {withNote.map((item) => (
          <ThankYouNote key={item.id} {...item} />
        ))}
      </Panel>

      <SmallText>
        Sponsor names are not shown to students. Your thank-you note reaches the donor without your contact
        details.
      </SmallText>
    </ScreenCard>
  )
}

export default Funding
