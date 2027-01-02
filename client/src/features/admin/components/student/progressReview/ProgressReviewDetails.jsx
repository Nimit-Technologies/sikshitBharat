import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, ChevronDown } from 'lucide-react'
import { Button } from '@/shared/components/ui/button'
import StatusChange from '@/features/admin/components/status/StatusChange'

// Progress details: the whole design, self-contained. It does no data fetching;
// the page passes everything in as props.
//
// Props:
//   student       { name, applicationId, exam, institute, course }
//   progress      { status: 'Active' | 'At risk' | 'Dropped' | null,
//                   finalOutcome: { examAttempted, scoreRank, qualified, collegeAdmitted } | null,
//                   entries: [{ id, month: 'YYYY-MM', attendancePercent, testsTaken, averageScorePercent,
//                               rankPercentile, subjectScores: [{ subject, score }], mentorRemark, studentComment }] }
//   month         'YYYY-MM' to show in "Monthly update"; defaults to the latest entry
//   monthPath     (month) => URL that shows that month, used by "View" under Earlier months
//   profilePath   URL for "Open student profile"
//   backPath      URL for "Back"
//   onSaveStatus  (status) => void; "Save status" is disabled without it
//   onFlagEntry   (entry) => void; "Flag entry" is disabled without it
//   onStatusChange  (status, remark) => void; makes the header status badge clickable

const EMPTY = '—'
const STATUSES = ['Active', 'At risk', 'Dropped']
const MONTH_NAMES = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

// '2026-10' → 'Oct 2026'
function formatMonth(yearMonth) {
  if (!yearMonth) return EMPTY
  const [y, m] = yearMonth.split('-')
  return `${MONTH_NAMES[Number(m) - 1]} ${y}`
}

const percent = (value) => (value == null ? EMPTY : `${value}%`)

function yesNo(value) {
  if (value === true) return 'Yes'
  if (value === false) return 'No'
  return EMPTY
}

const subjectText = (scores = []) => scores.map((s) => `${s.subject} ${s.score}`).join(' · ')

const Field = ({ label, value }) => (
  <div className="min-w-0">
    <p className="mb-1 text-[11px] font-medium tracking-wide text-muted-foreground uppercase">{label}</p>
    <div className="min-h-8 rounded-md border border-border bg-muted/40 px-2.5 py-1.5 text-sm break-words">
      {value === 0 ? 0 : value || EMPTY}
    </div>
  </div>
)

const Section = ({ title, fields, children }) => (
  <div className="rounded-xl border border-border bg-background p-4 sm:p-5">
    <h2 className="mb-3 font-semibold">{title}</h2>
    {fields ? (
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {fields.map(([label, value]) => (
          <Field key={label} label={label} value={value} />
        ))}
      </div>
    ) : (
      children
    )}
  </div>
)

const ProgressReviewDetails = ({
  student = {},
  progress = {},
  month,
  monthPath,
  profilePath,
  backPath,
  onSaveStatus,
  onFlagEntry,
  onStatusChange,
}) => {
  const [status, setStatus] = useState(progress.status ?? STATUSES[0])
  const entries = progress.entries ?? []
  const latest = entries[entries.length - 1]
  const entry = entries.find((e) => e.month === month) ?? latest
  const earlier = entries.filter((e) => e !== entry).reverse()
  const outcome = progress.finalOutcome ?? {}

  const monthFields = entry && [
    ['Month', formatMonth(entry.month)],
    ['Attendance %', percent(entry.attendancePercent)],
    ['Tests taken', entry.testsTaken],
    ['Average test score %', percent(entry.averageScorePercent)],
    ['Rank / percentile in institute test', entry.rankPercentile],
    ['Subject scores', subjectText(entry.subjectScores)],
    ['Mentor remark', entry.mentorRemark],
    ['Student comment', entry.studentComment],
  ]

  const outcomeFields = [
    ['Exam attempted', yesNo(outcome.examAttempted)],
    ['Score / rank', outcome.scoreRank],
    ['Qualified', yesNo(outcome.qualified)],
    ['College admitted', outcome.collegeAdmitted],
  ]

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex flex-col gap-4 rounded-xl border border-border bg-background p-4 sm:flex-row sm:items-center sm:p-5">
        <div className="flex min-w-0 flex-1 items-center gap-4">
          <div
            className="size-14 shrink-0 rounded-full bg-muted-foreground/30 sm:size-16"
            aria-hidden="true"
          />
          <div className="min-w-0">
            <h2 className="truncate text-lg font-semibold">{student.name}</h2>
            <p className="text-sm text-muted-foreground">
              {[student.applicationId, student.exam, student.institute, student.course]
                .filter(Boolean)
                .join(' · ')}
            </p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <StatusChange
            status={progress.status}
            options={STATUSES}
            subtitle={student.name}
            onChange={onStatusChange}
          />
          {profilePath && (
            <Button variant="outline" asChild>
              <Link to={profilePath}>Open student profile</Link>
            </Button>
          )}
          {backPath && (
            <Button variant="outline" asChild>
              <Link to={backPath}>
                <ArrowLeft />
                Back
              </Link>
            </Button>
          )}
        </div>
      </div>

      {entry ? (
        <Section title={`Monthly update · ${formatMonth(entry.month)}`} fields={monthFields} />
      ) : (
        <Section title="Monthly update">
          <p className="py-4 text-center text-sm text-muted-foreground">No monthly entries yet.</p>
        </Section>
      )}

      <Section title="Final outcome" fields={outcomeFields} />

      {/* Status */}
      <div className="flex flex-col gap-3 rounded-xl border border-border bg-background p-4 sm:flex-row sm:items-end sm:justify-between sm:p-5">
        <div className="w-full sm:max-w-xs">
          <label
            htmlFor="progress-status"
            className="mb-1.5 block text-[11px] font-medium tracking-wide text-muted-foreground uppercase"
          >
            Set status
          </label>
          <div className="relative">
            <select
              id="progress-status"
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className="h-10 w-full appearance-none rounded-md border border-border bg-background pr-8 pl-3 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
            >
              {STATUSES.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
            <ChevronDown className="pointer-events-none absolute top-1/2 right-2.5 size-4 -translate-y-1/2" />
          </div>
        </div>
        <div className="flex gap-2">
          <Button
            variant="outline"
            size="lg"
            onClick={() => onFlagEntry(entry)}
            disabled={!onFlagEntry || !entry}
            title={onFlagEntry ? undefined : 'Not connected yet'}
          >
            Flag entry
          </Button>
          <Button
            size="lg"
            onClick={() => onSaveStatus(status)}
            disabled={!onSaveStatus}
            title={onSaveStatus ? undefined : 'Not connected yet'}
          >
            Save status
          </Button>
        </div>
      </div>

      {/* Earlier months */}
      <Section title="Earlier months">
        {earlier.length === 0 ? (
          <p className="py-4 text-center text-sm text-muted-foreground">No earlier months.</p>
        ) : (
          <div className="overflow-x-auto rounded-lg border border-border">
            <table className="w-full text-sm">
              <thead className="border-b border-border bg-muted text-left">
                <tr>
                  <th className="px-3 py-2.5 font-semibold">Month</th>
                  <th className="px-3 py-2.5 font-semibold">Attendance %</th>
                  <th className="px-3 py-2.5 font-semibold">Average score %</th>
                  <th className="px-3 py-2.5 font-semibold">Action</th>
                </tr>
              </thead>
              <tbody>
                {earlier.map((e) => (
                  <tr key={e.id} className="border-b border-border last:border-0">
                    <td className="px-3 py-2">{formatMonth(e.month)}</td>
                    <td className="px-3 py-2">{percent(e.attendancePercent)}</td>
                    <td className="px-3 py-2">{percent(e.averageScorePercent)}</td>
                    <td className="px-3 py-2">
                      {monthPath ? (
                        <Link to={monthPath(e.month)} className="underline">
                          View
                        </Link>
                      ) : (
                        EMPTY
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Section>
    </div>
  )
}

export default ProgressReviewDetails
