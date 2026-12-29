import { useState } from 'react'
import { useSelector } from 'react-redux'
import { Button, ScreenCard, SmallText } from '@/shared/components/common'
import { Badge, Panel, PanelRow, ProgressBar } from '@/features/student/components/common'
import { funding } from '@/features/student/data/sampleStudent'
import { formatRupees } from '@/features/student/lib/format'
import { selectStudent } from '@/features/student/slice'

const Funding = () => {
  const { about, eligibility } = useSelector(selectStudent)
  const [isSent, setIsSent] = useState(false)
  const { verifiedNeed, funded } = funding

  const totals = [
    { label: 'Verified need', amount: verifiedNeed },
    { label: 'Funded', amount: funded },
    { label: 'Remaining', amount: verifiedNeed - funded },
  ]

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
              <dd className="text-[15px] font-bold min-[360px]:text-lg sm:text-xl">{formatRupees(amount)}</dd>
            </div>
          ))}
        </dl>
        <ProgressBar label="Amount funded" value={funded} max={verifiedNeed} />
      </Panel>

      <Panel title="Funding received">
        <PanelRow title="₹25,000 received" detail="4 Jan · from a sponsor" />
        <PanelRow title="₹16,000 received" detail="18 Jan · from the general pool" />
      </Panel>

      <Panel title="Thank-you notes">
        <SmallText>
          For each amount you receive, Sikshit Bharat writes a short thank-you message. Read it and click
          Send. We deliver it to the donor for you.
        </SmallText>

        {isSent ? (
          <PanelRow title="For ₹25,000 received on 4 Jan" detail="Sent just now">
            <Badge tone="success">Sent</Badge>
          </PanelRow>
        ) : (
          <div className="flex flex-col gap-2.5 rounded-[10px] border border-blue-200 bg-student-tint-soft px-4 py-3.5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="text-sm font-semibold">For ₹25,000 received on 4 Jan</div>
              <Badge tone="info">Ready to send</Badge>
            </div>

            <blockquote className="rounded-lg border border-student-line bg-white px-3.5 py-3 text-sm leading-[1.55] text-gray-800">
              “Thank you for supporting my {eligibility.exam} 2027 coaching. Your help means my family does
              not have to worry about the fee, and I can focus on my studies. I will work hard to make you
              proud. – {about.firstName}”
            </blockquote>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="text-[13px] text-student-muted">
                The message is set by Sikshit Bharat and cannot be edited.
              </span>
              {/* TODO: send the note through the API. */}
              <Button
                className="min-h-11 w-full px-[18px] py-2.5 text-sm sm:w-auto desktop:min-h-0"
                onClick={() => setIsSent(true)}
              >
                Send thank you
              </Button>
            </div>
          </div>
        )}

        <PanelRow title="For ₹16,000 received on 18 Jan" detail="Sent on 20 Jan" hasDivider={false}>
          <Badge tone="success">Sent</Badge>
        </PanelRow>
      </Panel>

      <SmallText>
        Sponsor names are not shown to students. Your thank-you note reaches the donor without your contact
        details.
      </SmallText>
    </ScreenCard>
  )
}

export default Funding
