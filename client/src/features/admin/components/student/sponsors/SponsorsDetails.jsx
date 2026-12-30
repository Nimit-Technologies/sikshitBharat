import { Button } from '@/shared/components/ui/button'

// Sponsors of one student: the whole design, self-contained. It does no data fetching;
// the page passes everything in as props. Only public donors are named, and no
// donor contact details are shown.
//
// Props:
//   title           heading, default "Sponsors"
//   sponsors        { verifiedNeed, funded, remaining,   (amounts in rupees)
//                     sponsors: [{ id, displayName, donorType, donationDate, allocationDate,
//                                  thankYouNote: { text, status: 'pending' | 'approved' | 'rejected' } | null }] }
//   onModerate      called by "Moderate thank-you notes"; the button is disabled without it
//   onApproveNote, onRejectNote
//                   called with the sponsor row; Approve / Reject are disabled without them

const EMPTY = '—'

// '2026-11-02' → '02/11/2026'
function formatDate(iso) {
  if (!iso) return EMPTY
  const [y, m, d] = iso.slice(0, 10).split('-')
  return `${d}/${m}/${y}`
}

// 120000 → '₹ 1,20,000'
function formatRupees(amount) {
  return amount == null ? EMPTY : `₹ ${amount.toLocaleString('en-IN')}`
}

const Field = ({ label, value }) => (
  <div className="min-w-0">
    <p className="mb-1 text-[11px] font-medium tracking-wide text-muted-foreground uppercase">{label}</p>
    <div className="min-h-8 rounded-md border border-border bg-muted/40 px-2.5 py-1.5 text-sm break-words">
      {value || EMPTY}
    </div>
  </div>
)

const ActionLink = ({ onClick, children }) => (
  <button
    type="button"
    onClick={onClick}
    disabled={!onClick}
    title={onClick ? undefined : 'Not connected yet'}
    className="cursor-pointer hover:underline disabled:cursor-default disabled:text-muted-foreground disabled:no-underline"
  >
    {children}
  </button>
)

const NOTE_STATUS = { approved: 'Approved', rejected: 'Rejected' }

const ThankYouNote = ({ row, onApproveNote, onRejectNote }) => {
  const note = row.thankYouNote
  if (!note) return EMPTY
  return (
    <>
      <span>{note.text}</span>
      <span className="mt-1 block">
        {note.status === 'pending' ? (
          <>
            <ActionLink onClick={onApproveNote && (() => onApproveNote(row))}>Approve</ActionLink>
            {' / '}
            <ActionLink onClick={onRejectNote && (() => onRejectNote(row))}>Reject</ActionLink>
          </>
        ) : (
          <span className="text-xs text-muted-foreground">{NOTE_STATUS[note.status]}</span>
        )}
      </span>
    </>
  )
}

const COLUMNS = ['Donor display name', 'Donor type', 'Donation date', 'Allocation date', 'Thank-you note']

const SponsorsDetails = ({ title = 'Sponsors', sponsors = {}, onModerate, onApproveNote, onRejectNote }) => {
  const rows = sponsors.sponsors ?? []

  return (
    <div>
      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <h2 className="font-semibold">{title}</h2>
        <Button
          size="lg"
          onClick={onModerate}
          disabled={!onModerate}
          title={onModerate ? undefined : 'Not connected yet'}
        >
          Moderate thank-you notes
        </Button>
      </div>

      <div className="space-y-5">
        <div className="grid grid-cols-1 gap-x-4 gap-y-3 sm:grid-cols-2 lg:grid-cols-3">
          <Field
            label="Verified need"
            value={sponsors.verifiedNeed == null ? 'Not set yet' : formatRupees(sponsors.verifiedNeed)}
          />
          <Field label="Funded" value={formatRupees(sponsors.funded)} />
          <Field label="Remaining" value={formatRupees(sponsors.remaining)} />
        </div>

        <div className="overflow-x-auto rounded-lg border border-border">
          <table className="w-full min-w-[720px] text-sm">
            <thead className="border-b border-border bg-muted text-left">
              <tr>
                {COLUMNS.map((col) => (
                  <th key={col} className="px-3 py-2.5 font-semibold">
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.length === 0 ? (
                <tr>
                  <td colSpan={COLUMNS.length} className="px-3 py-6 text-center text-muted-foreground">
                    No sponsors yet.
                  </td>
                </tr>
              ) : (
                rows.map((row) => (
                  <tr key={row.id} className="border-b border-border align-top last:border-0">
                    <td className="px-3 py-2.5">{row.displayName || 'Anonymous donor'}</td>
                    <td className="px-3 py-2.5">{row.donorType || EMPTY}</td>
                    <td className="px-3 py-2.5">{formatDate(row.donationDate)}</td>
                    <td className="px-3 py-2.5">{formatDate(row.allocationDate)}</td>
                    <td className="max-w-xs px-3 py-2.5">
                      <ThankYouNote row={row} onApproveNote={onApproveNote} onRejectNote={onRejectNote} />
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

export default SponsorsDetails
