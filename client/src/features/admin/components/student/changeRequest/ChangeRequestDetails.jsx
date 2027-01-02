import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { Button } from '@/shared/components/ui/button'
import StatusChange from '@/features/admin/components/status/StatusChange'

// Change request details: the whole design, self-contained. It does no data fetching;
// the page passes everything in as props.
//
// Props:
//   request       { status: 'Waiting' | 'Approved' | 'Rejected', request, requestedAt, currentExam,
//                   requestedExam, feePaid, reason,
//                   student: { name, applicationId, studentType, academicYear },
//                   currentCourse: { institute, course, batch: { startDate, endDate, mode, branch }, courseFee } }
//   profilePath   URL for "Open student profile"
//   backPath      URL for "Back"
//   onApprove     (remark) => void; "Approve" is disabled without it
//   onReject      (remark) => void; "Reject" is disabled without it or while the remark is empty
//   statusOptions statuses offered in the status popup, e.g. ['Waiting', 'Approved', 'Rejected']
//   onStatusChange  (status, remark) => void; makes the header status badge clickable

const EMPTY = '—'

const STATUS_LABEL = { Waiting: 'Waiting for approval', Approved: 'Approved', Rejected: 'Rejected' }

// '2026-12-10' → '10/12/2026'
function formatDate(iso) {
  if (!iso) return EMPTY
  const [y, m, d] = iso.slice(0, 10).split('-')
  return `${d}/${m}/${y}`
}

// 120000 → '₹ 1,20,000'
function formatRupees(amount) {
  return amount == null ? EMPTY : `₹ ${amount.toLocaleString('en-IN')}`
}

function batchText(batch) {
  if (!batch) return EMPTY
  const dates = `${formatDate(batch.startDate)} – ${formatDate(batch.endDate)}`
  return [dates, batch.mode, batch.branch].filter(Boolean).join(' · ')
}

const Field = ({ label, value }) => (
  <div className="min-w-0">
    <p className="mb-1 text-[11px] font-medium tracking-wide text-muted-foreground uppercase">{label}</p>
    <div className="min-h-8 rounded-md border border-border bg-muted/40 px-2.5 py-1.5 text-sm break-words">
      {value || EMPTY}
    </div>
  </div>
)

const Section = ({ title, fields }) => (
  <div className="rounded-xl border border-border bg-background p-4 sm:p-5">
    <h2 className="mb-3 font-semibold">{title}</h2>
    <div className="grid grid-cols-1 gap-x-3 gap-y-3 sm:grid-cols-2">
      {fields.map(([label, value]) => (
        <Field key={label} label={label} value={value} />
      ))}
    </div>
  </div>
)

const ChangeRequestDetails = ({
  request = {},
  profilePath,
  backPath,
  onApprove,
  onReject,
  statusOptions,
  onStatusChange,
}) => {
  const [remark, setRemark] = useState('')
  const r = request
  const student = r.student ?? {}
  const course = r.currentCourse ?? {}
  const waiting = r.status === 'Waiting'
  const trimmed = remark.trim()

  const requestFields = [
    ['Request', r.request],
    ['Request date', formatDate(r.requestedAt)],
    ['Current exam', r.currentExam],
    ['Requested exam', r.requestedExam],
    ['Fee paid', r.feePaid == null ? EMPTY : r.feePaid ? 'Yes' : 'No'],
    ['Reason', r.reason],
  ]

  const courseFields = [
    ['Institute', course.institute],
    ['Course', course.course],
    ['Batch', batchText(course.batch)],
    ['Course fee', formatRupees(course.courseFee)],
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
              {[
                student.applicationId,
                student.studentType,
                student.academicYear && `Academic year ${student.academicYear}`,
              ]
                .filter(Boolean)
                .join(' · ')}
            </p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <StatusChange
            status={r.status}
            options={statusOptions}
            getLabel={(s) => STATUS_LABEL[s] ?? s}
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

      <Section title="Request" fields={requestFields} />
      <Section title="Current exam and course" fields={courseFields} />

      {/* Decision: only while the request is waiting */}
      {waiting && (
        <div className="rounded-xl border border-border bg-background p-4 sm:p-5">
          <label
            htmlFor="change-request-remark"
            className="mb-1.5 block text-[11px] font-medium tracking-wide text-muted-foreground uppercase"
          >
            Remark (required to reject)
          </label>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <input
              id="change-request-remark"
              value={remark}
              onChange={(e) => setRemark(e.target.value)}
              className="h-10 min-w-0 flex-1 rounded-md border border-border bg-background px-3 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
            />
            <div className="flex gap-2">
              <Button
                variant="outline"
                size="lg"
                onClick={() => onReject(trimmed)}
                disabled={!onReject || !trimmed}
                title={!onReject ? 'Not connected yet' : !trimmed ? 'Write a remark to reject' : undefined}
              >
                Reject
              </Button>
              <Button
                size="lg"
                onClick={() => onApprove(trimmed)}
                disabled={!onApprove}
                title={onApprove ? undefined : 'Not connected yet'}
              >
                Approve
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default ChangeRequestDetails
