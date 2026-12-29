import { Button, ScreenCard } from '@/shared/components/common'
import { Badge, Panel, PanelRow } from '@/features/student/components/common'

const months = ['Jan', 'Feb', 'Mar', 'Apr']

const updates = [
  { month: 'March 2027', tone: 'success', status: 'On time' },
  { month: 'February 2027', tone: 'warning', status: 'Late · sent 10 Mar' },
  {
    month: 'January 2027',
    tone: 'danger',
    status: 'Low attendance · flagged',
    note: 'Verifier note: attendance below 75%. Please explain in next update.',
  },
]

// `summary` is read out with the chart; `aside` can show it differently.
const TrendChart = ({ title, summary, aside = summary, points, lineClassName, labels }) => (
  <Panel title={title} aside={<span className="text-[13px] text-student-muted">{aside}</span>}>
    <svg
      viewBox="0 0 660 70"
      preserveAspectRatio="none"
      role="img"
      aria-label={`${title}, January to April. ${summary}`}
      className="h-[70px] w-full max-w-[660px]"
    >
      <polyline
        points={points}
        fill="none"
        strokeWidth="2.5"
        vectorEffect="non-scaling-stroke"
        className={lineClassName}
      />
    </svg>

    {labels && (
      <div aria-hidden="true" className="flex justify-between text-xs text-student-muted">
        {labels.map((label) => (
          <span key={label}>{label}</span>
        ))}
      </div>
    )}
  </Panel>
)

const Progress = () => (
  <ScreenCard
    title="Your progress"
    description="Update by the 7th of every month. Your sponsors see this."
    actions={
      <>
        <Button to="/student/exam-result" variant="text">
          Enter final result
        </Button>
        <Button to="/student/monthly-update">Add this month’s update</Button>
      </>
    }
  >
    <TrendChart
      title="Attendance %"
      summary="Target 75%"
      points="0,20 220,26 440,48 660,18"
      lineClassName="stroke-student-blue"
      labels={months}
    />
    <TrendChart
      title="Average test score %"
      summary="58 → 71"
      aside={
        <>
          58 <span className="font-[system-ui]">→</span> 71
        </>
      }
      points="0,52 220,48 440,40 660,22"
      lineClassName="stroke-orange-700"
    />

    <Panel>
      <PanelRow title="April 2027">
        <Badge tone="info">Due 7 May</Badge>
        <Button to="/student/monthly-update" variant="link">
          Add
        </Button>
      </PanelRow>

      {updates.map(({ month, tone, status, note }) => (
        <PanelRow key={month} title={month} detail={note}>
          <Badge tone={tone}>{status}</Badge>
        </PanelRow>
      ))}
    </Panel>
  </ScreenCard>
)

export default Progress
