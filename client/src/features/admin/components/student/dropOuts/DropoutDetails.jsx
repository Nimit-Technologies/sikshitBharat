import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { Button } from '@/shared/components/ui/button'
import StatusChange from '@/features/admin/components/status/StatusChange'

// Dropout details: the whole design, self-contained. It does no data fetching;
// the page passes everything in as props.
//
// Props:
//   dropout       { droppedAt, stage, reason, student: { name, applicationId, studentType, exam, institute } }
//   changes       status history, oldest first: [{ id, from, to, by: { name, role }, at }]
//   profilePath   URL for "Open student profile"
//   backPath      URL for "Back"
//   status        the student's status shown in the header, default 'Dropped'
//   statusOptions statuses offered in the status popup
//   onStatusChange  (status, remark) => void; makes the header status badge clickable

const EMPTY = '—'

// '2026-11-28T10:15:00' → '28/11/2026'
function formatDate(iso) {
  if (!iso) return EMPTY
  const [y, m, d] = iso.slice(0, 10).split('-')
  return `${d}/${m}/${y}`
}

// '2026-11-28T10:15:00' → '28/11/2026 10:15'
function formatDateTime(iso) {
  if (!iso) return EMPTY
  return `${formatDate(iso)} ${iso.slice(11, 16)}`.trim()
}

const Field = ({ label, value }) => (
  <div className="min-w-0">
    <p className="mb-1 text-[11px] font-medium tracking-wide text-muted-foreground uppercase">{label}</p>
    <div className="min-h-8 rounded-md border border-border bg-muted/40 px-2.5 py-1.5 text-sm break-words">
      {value || EMPTY}
    </div>
  </div>
)

const DropoutDetails = ({
  dropout = {},
  changes = [],
  profilePath,
  backPath,
  status = 'Dropped',
  statusOptions,
  onStatusChange,
}) => {
  const student = dropout.student ?? {}

  const fields = [
    ['Dropped on', formatDate(dropout.droppedAt)],
    ['Stage when dropped', dropout.stage],
    ['Reason', dropout.reason],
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
              {[student.applicationId, student.studentType, student.exam, student.institute]
                .filter(Boolean)
                .join(' · ')}
            </p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <StatusChange
            status={status}
            options={statusOptions}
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

      {/* Dropout */}
      <div className="rounded-xl border border-border bg-background p-4 sm:p-5">
        <h2 className="mb-3 font-semibold">Dropout</h2>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          {fields.map(([label, value]) => (
            <Field key={label} label={label} value={value} />
          ))}
        </div>
      </div>

      {/* Status history */}
      <div className="rounded-xl border border-border bg-background p-4 sm:p-5">
        <h2 className="mb-3 font-semibold">Status history</h2>
        {changes.length === 0 ? (
          <p className="py-4 text-center text-sm text-muted-foreground">No status changes yet.</p>
        ) : (
          <div className="overflow-x-auto rounded-lg border border-border">
            <table className="w-full text-sm">
              <thead className="border-b border-border bg-muted text-left">
                <tr>
                  <th className="px-3 py-2.5 font-semibold">Status change</th>
                  <th className="px-3 py-2.5 font-semibold">By</th>
                  <th className="px-3 py-2.5 font-semibold">When</th>
                </tr>
              </thead>
              <tbody>
                {changes.map((c) => (
                  <tr key={c.id} className="border-b border-border last:border-0">
                    <td className="px-3 py-2.5">
                      {c.from} → {c.to}
                    </td>
                    <td className="px-3 py-2.5">{c.by?.name}</td>
                    <td className="px-3 py-2.5 whitespace-nowrap">{formatDateTime(c.at)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}

export default DropoutDetails
