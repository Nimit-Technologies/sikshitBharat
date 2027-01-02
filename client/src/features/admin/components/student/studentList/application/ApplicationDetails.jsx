import { Button } from '@/shared/components/ui/button'

// Application tab: the whole design, self-contained. It does no data fetching;
// the page passes everything in as props.
//
// Props:
//   title            heading, e.g. "Tab 3 · Application"
//   application      { academicYear, targetExam, currentStep, totalSteps, status, draftExpiresOn,
//                      infoRequestedMessage, consentStatus: { type: 'self' | 'guardian', done, date },
//                      declaration: { accepted, acceptedAt }, submittedAt, decidedAt, rejectionReason }
//   onApprove, onReject, onRequestInfo, onAssignVerifier
//                    called by the buttons; a button without its handler is disabled

const EMPTY = '—'

// '2026-11-02' or '2026-11-02T14:35:00' → '02/11/2026' / '02/11/2026 14:35'
function formatDate(iso, withTime = false) {
  if (!iso) return EMPTY
  const [y, m, d] = iso.slice(0, 10).split('-')
  const time = withTime ? iso.slice(11, 16) : ''
  return `${d}/${m}/${y}${time ? ` ${time}` : ''}`
}

function stepText(current, total) {
  if (!current) return EMPTY
  return total ? `Step ${current} of ${total}` : `Step ${current}`
}

function consentText(consentStatus) {
  if (!consentStatus) return EMPTY
  const who = consentStatus.type === 'self' ? 'Self-consent' : 'Guardian consent'
  return consentStatus.done ? `${who} · Done · ${formatDate(consentStatus.date)}` : `${who} · Pending`
}

function declarationText(declaration) {
  if (!declaration) return EMPTY
  return declaration.accepted ? `Yes · ${formatDate(declaration.acceptedAt, true)}` : 'No'
}

const Field = ({ label, value }) => (
  <div className="min-w-0">
    <p className="mb-1 text-[11px] font-medium tracking-wide text-muted-foreground uppercase">{label}</p>
    <div className="min-h-8 rounded-md border border-border bg-muted/40 px-2.5 py-1.5 text-sm break-words">
      {value || EMPTY}
    </div>
  </div>
)

const ActionButton = ({ onClick, variant = 'outline', children }) => (
  <Button
    variant={variant}
    size="lg"
    onClick={onClick}
    disabled={!onClick}
    title={onClick ? undefined : 'Not connected yet'}
  >
    {children}
  </Button>
)

const ApplicationDetails = ({
  title = 'Application',
  application = {},
  onApprove,
  onReject,
  onRequestInfo,
  onAssignVerifier,
}) => {
  const a = application

  const fields = [
    ['Academic year', a.academicYear],
    ['Target exam', a.targetExam],
    ['Current step', stepText(a.currentStep, a.totalSteps)],
    ['Status', a.status],
    ['Draft expires on', formatDate(a.draftExpiresOn)],
    ['Info requested message', a.infoRequestedMessage],
    ['Self-consent / guardian consent status', consentText(a.consentStatus)],
    ['Declaration accepted', declarationText(a.declaration)],
    ['Submitted at', formatDate(a.submittedAt)],
    ['Decided at', formatDate(a.decidedAt)],
    ['Rejection reason', a.rejectionReason],
  ]

  return (
    <div>
      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <h2 className="font-semibold">{title}</h2>
        <div className="flex flex-wrap gap-2">
          <ActionButton variant="default" onClick={onApprove}>
            Approve
          </ActionButton>
          <ActionButton onClick={onReject}>Reject (reason required)</ActionButton>
          <ActionButton onClick={onRequestInfo}>Request more info</ActionButton>
          <ActionButton onClick={onAssignVerifier}>Assign verifier</ActionButton>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-x-4 gap-y-3 sm:grid-cols-2 lg:grid-cols-3">
        {fields.map(([label, value]) => (
          <Field key={label} label={label} value={value} />
        ))}
      </div>
    </div>
  )
}

export default ApplicationDetails
