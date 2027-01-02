import { Button, ErrorNotice, ScreenCard, SmallText } from '@/shared/components/common'
import { Badge, Panel, PanelRow } from '@/features/student/components/common'
import { useGetProgressQuery } from '@/features/student/api'
import useStudent from '@/features/student/hooks/useStudent'
import { formatDay, formatMonth } from '@/features/student/lib/format'
import { getChartPoints, getDueDate, getMonthKey, getPendingMonths } from '@/features/student/lib/progress'

const getUpdateBadge = ({ status, isLate, submittedAt }) => {
  if (status === 'AT_RISK') return { tone: 'danger', label: 'Low attendance · flagged' }
  if (isLate) return { tone: 'warning', label: `Late · sent ${formatDay(submittedAt)}` }
  return { tone: 'success', label: 'On time' }
}

// `values` are percentages, one per month in `labels`. `summary` is read out with the chart.
const TrendChart = ({ title, summary, values, labels, lineClassName }) => (
  <Panel title={title} aside={<span className="text-[13px] text-student-muted">{summary}</span>}>
    <svg
      viewBox="0 0 660 70"
      preserveAspectRatio="none"
      role="img"
      aria-label={`${title}. ${labels.map((label, index) => `${label}: ${values[index]}`).join(', ')}.`}
      className="h-[70px] w-full max-w-[660px]"
    >
      <polyline
        points={getChartPoints(values)}
        fill="none"
        strokeWidth="2.5"
        vectorEffect="non-scaling-stroke"
        className={lineClassName}
      />
    </svg>

    <div aria-hidden="true" className="flex max-w-[660px] justify-between text-xs text-student-muted">
      {labels.map((label) => (
        <span key={label}>{label}</span>
      ))}
    </div>
  </Panel>
)

const Progress = () => {
  const { application, status } = useStudent()
  const isEnrolled = status === 'ENROLLED'
  const { data, isLoading, error } = useGetProgressQuery(undefined, {
    skip: !isEnrolled && status !== 'COMPLETED',
  })

  if (!data) {
    const getText = () => {
      if (isLoading) return 'Loading your progress…'
      return error ? '' : 'Your monthly updates start after you are funded and enrolled at your institute.'
    }
    return (
      <ScreenCard title="Your progress" actions={<Button to="/student/home">Back to home</Button>}>
        <SmallText>{getText()}</SmallText>
        <ErrorNotice error={error} />
      </ScreenCard>
    )
  }

  const { entries, outcome } = data
  const submitted = entries.filter(({ submittedAt }) => submittedAt)
  const drafts = entries.filter(({ submittedAt }) => !submittedAt).map(({ month }) => getMonthKey(month))
  const pending = isEnrolled ? getPendingMonths(application.batch, entries) : []

  // The API lists the newest month first; charts read from left to right.
  const oldestFirst = submitted.toReversed()
  const labels = oldestFirst.map(({ month }) => formatMonth(month).slice(0, 3))
  const scores = oldestFirst.map(({ avgScorePct }) => Number(avgScorePct))

  return (
    <ScreenCard
      title="Your progress"
      description="Update by the 7th of every month. Your sponsors see this."
      actions={
        isEnrolled && (
          <>
            <Button to="/student/exam-result" variant="text">
              Enter final result
            </Button>
            {pending.length > 0 && (
              <Button to={`/student/monthly-update?month=${pending[0]}`}>
                Add {formatMonth(pending[0])} update
              </Button>
            )}
          </>
        )
      }
    >
      {/* One point is not a trend. */}
      {submitted.length > 1 && (
        <>
          <TrendChart
            title="Attendance %"
            summary="Target 75%"
            values={oldestFirst.map(({ attendancePct }) => Number(attendancePct))}
            labels={labels}
            lineClassName="stroke-student-blue"
          />
          <TrendChart
            title="Average test score %"
            summary={`${scores[0]} to ${scores.at(-1)}`}
            values={scores}
            labels={labels}
            lineClassName="stroke-orange-700"
          />
        </>
      )}

      <Panel>
        {pending.toReversed().map((month) => (
          <PanelRow
            key={month}
            title={formatMonth(month)}
            detail={drafts.includes(month) ? 'Draft saved, not submitted' : undefined}
          >
            <Badge tone="info">Due {formatDay(getDueDate(month))}</Badge>
            <Button
              to={`/student/monthly-update?month=${month}`}
              variant="link"
              aria-label={`Add ${formatMonth(month)}`}
            >
              Add
            </Button>
          </PanelRow>
        ))}

        {submitted.map((entry) => {
          const { tone, label } = getUpdateBadge(entry)
          return (
            <PanelRow key={entry.id} title={formatMonth(entry.month)}>
              <Badge tone={tone}>{label}</Badge>
            </PanelRow>
          )
        })}

        {entries.length === 0 && pending.length === 0 && <SmallText>No updates yet.</SmallText>}
      </Panel>

      {outcome && (
        <Panel title="Exam result">
          <SmallText>
            {outcome.attempted
              ? [
                  outcome.scoreOrRank,
                  outcome.qualified ? 'Qualified' : 'Not qualified',
                  outcome.collegeAdmitted,
                ]
                  .filter(Boolean)
                  .join(' · ')
              : 'Exam not taken'}
          </SmallText>
        </Panel>
      )}
    </ScreenCard>
  )
}

export default Progress
