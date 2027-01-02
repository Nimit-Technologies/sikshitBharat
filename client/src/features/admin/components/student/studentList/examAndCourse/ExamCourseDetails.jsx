import { Button } from '@/shared/components/ui/button'

// Exam and course tab: the whole design, self-contained. It does no data fetching;
// the page passes everything in as props.
//
// Props:
//   title                 heading, e.g. "Tab 5 · Exam and course"
//   examCourse            { exam, institute: { name, city }, course,
//                           batch: { startDate, endDate, mode, branch }, courseFee,
//                           instituteRequest: { name, city, course, proofFile } | null,
//                           examSwitch: { status: 'none' | 'pending' | 'approved' | 'rejected', from, to, requestedAt } }
//   onApproveExamSwitch   called by "Approve exam switch"; the button is disabled without it
//                         or when there is no pending request

const EMPTY = '—'

// '2026-04-01' → '01/04/2026'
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

function instituteRequestText(request) {
  if (!request) return 'Not requested (institute is listed)'
  return [request.name, request.city, request.course, request.proofFile].filter(Boolean).join(' · ')
}

const SWITCH_STATUS = { pending: 'Pending', approved: 'Approved', rejected: 'Rejected' }

function examSwitchText(examSwitch) {
  if (!examSwitch || examSwitch.status === 'none') return 'Not requested'
  return `${examSwitch.from} → ${examSwitch.to} · ${SWITCH_STATUS[examSwitch.status]} · ${formatDate(examSwitch.requestedAt)}`
}

const Field = ({ label, value }) => (
  <div className="min-w-0">
    <p className="mb-1 text-[11px] font-medium tracking-wide text-muted-foreground uppercase">{label}</p>
    <div className="min-h-8 rounded-md border border-border bg-muted/40 px-2.5 py-1.5 text-sm break-words">
      {value || EMPTY}
    </div>
  </div>
)

const ExamCourseDetails = ({ title = 'Exam and course', examCourse = {}, onApproveExamSwitch }) => {
  const e = examCourse
  const isPending = e.examSwitch?.status === 'pending'
  const canApprove = Boolean(onApproveExamSwitch) && isPending
  const blockedReason = isPending ? 'Not connected yet' : 'No pending exam switch request'

  const fields = [
    ['Exam', e.exam],
    ['Institute', e.institute && [e.institute.name, e.institute.city].filter(Boolean).join(', ')],
    ['Course', e.course],
    ['Batch', batchText(e.batch)],
    ['Course fee', formatRupees(e.courseFee)],
    ['Request an institute', instituteRequestText(e.instituteRequest)],
    ['Exam switch request', examSwitchText(e.examSwitch)],
  ]

  return (
    <div>
      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <h2 className="font-semibold">{title}</h2>
        <Button
          size="lg"
          onClick={onApproveExamSwitch}
          disabled={!canApprove}
          title={canApprove ? undefined : blockedReason}
        >
          Approve exam switch
        </Button>
      </div>

      <div className="grid grid-cols-1 gap-x-4 gap-y-3 sm:grid-cols-2 lg:grid-cols-3">
        {fields.map(([label, value]) => (
          <Field key={label} label={label} value={value} />
        ))}
      </div>
    </div>
  )
}

export default ExamCourseDetails
