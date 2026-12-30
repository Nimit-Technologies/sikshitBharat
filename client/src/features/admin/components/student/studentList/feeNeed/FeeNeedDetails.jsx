import { Button } from '@/shared/components/ui/button'

// Fee need tab: the whole design, self-contained. It does no data fetching;
// the page passes everything in as props.
//
// Props:
//   title               heading, e.g. "Tab 6 · Fee need"
//   feeNeed             { supportingProof: { fileName, url } | null,
//                         components: [{ label, amount }], deductions: [{ label, amount }],
//                         verifiedNeed, fundedSoFar, remaining }   (amounts in rupees)
//   onSetVerifiedNeed   called by "Set verified need"; the button is disabled without it
//   onViewProof         called by "View" next to the supporting proof; hidden without it

const EMPTY = '—'

// 120000 → '₹ 1,20,000'
function formatRupees(amount) {
  return amount == null ? EMPTY : `₹ ${amount.toLocaleString('en-IN')}`
}

const Field = ({ label, children }) => (
  <div className="min-w-0">
    <p className="mb-1 text-[11px] font-medium tracking-wide text-muted-foreground uppercase">{label}</p>
    <div className="min-h-8 rounded-md border border-border bg-muted/40 px-2.5 py-1.5 text-sm break-words">
      {children || EMPTY}
    </div>
  </div>
)

// Two-column table: name and amount.
const AmountTable = ({ title, nameHeader, rows = [] }) => (
  <section>
    <h3 className="mb-2 text-sm font-semibold">{title}</h3>
    <div className="overflow-hidden rounded-lg border border-border">
      <table className="w-full text-sm">
        <thead className="border-b border-border bg-muted text-left">
          <tr>
            <th className="w-1/2 px-3 py-2.5 font-semibold">{nameHeader}</th>
            <th className="px-3 py-2.5 font-semibold">Amount</th>
          </tr>
        </thead>
        <tbody>
          {rows.length === 0 ? (
            <tr>
              <td colSpan={2} className="px-3 py-2.5 text-muted-foreground">
                None
              </td>
            </tr>
          ) : (
            rows.map((row) => (
              <tr key={row.label} className="border-b border-border last:border-0">
                <td className="px-3 py-2.5">{row.label}</td>
                <td className="px-3 py-2.5">{formatRupees(row.amount)}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  </section>
)

const FeeNeedDetails = ({ title = 'Fee need', feeNeed = {}, onSetVerifiedNeed, onViewProof }) => {
  const f = feeNeed

  return (
    <div>
      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <h2 className="font-semibold">{title}</h2>
        <Button
          size="lg"
          onClick={onSetVerifiedNeed}
          disabled={!onSetVerifiedNeed}
          title={onSetVerifiedNeed ? undefined : 'Not connected yet'}
        >
          Set verified need
        </Button>
      </div>

      <div className="space-y-5">
        <div className="grid grid-cols-1 gap-x-4 gap-y-3 sm:grid-cols-2 lg:grid-cols-3">
          <Field label="Supporting proof">
            {f.supportingProof && (
              <>
                {f.supportingProof.fileName}
                {onViewProof && (
                  <>
                    {' · '}
                    <button type="button" onClick={onViewProof} className="cursor-pointer underline">
                      View
                    </button>
                  </>
                )}
              </>
            )}
          </Field>
          <Field label="Verified need">
            {f.verifiedNeed == null ? 'Not set yet' : `${formatRupees(f.verifiedNeed)} (total − deductions)`}
          </Field>
          <Field label="Funded so far">{formatRupees(f.fundedSoFar)}</Field>
          <Field label="Remaining">{formatRupees(f.remaining)}</Field>
        </div>

        <AmountTable title="Fee components" nameHeader="Component" rows={f.components} />
        <AmountTable title="Deductions" nameHeader="Deduction" rows={f.deductions} />
      </div>
    </div>
  )
}

export default FeeNeedDetails
