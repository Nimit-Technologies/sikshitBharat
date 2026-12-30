import { Link } from 'react-router-dom'
import { Button } from '@/shared/components/ui/button'

// Sponsors list: table on tablet and desktop, cards on phone. Self-contained;
// it does no data fetching, the page passes everything in as props.
//
// Props:
//   rows          [{ id, student: { name, applicationId }, verifiedNeed, funded, remaining,
//                    fundingStatus, sponsorCount, pendingNotes }]   (amounts in rupees)
//   detailsPath   (id) => URL of the student's sponsors details, used by "View"

const EMPTY = '—'

// 120000 → '₹ 1,20,000'
function formatRupees(amount) {
  return amount == null ? EMPTY : `₹ ${amount.toLocaleString('en-IN')}`
}

const COLUMNS = [
  'Student',
  'Application ID',
  'Verified need',
  'Funded',
  'Remaining',
  'Funding',
  'Sponsors',
  'Pending notes',
  'Action',
]

const ViewButton = ({ to }) => (
  <Button variant="outline" size="lg" asChild>
    <Link to={to}>View</Link>
  </Button>
)

const SponsorTable = ({ rows = [], detailsPath }) => {
  if (rows.length === 0) {
    return (
      <div className="rounded-lg border border-border bg-background p-8 text-center text-sm text-muted-foreground">
        No students match these filters.
      </div>
    )
  }

  return (
    <>
      {/* Tablet and desktop: table */}
      <div className="hidden overflow-x-auto rounded-lg border border-border bg-background md:block">
        <table className="w-full text-sm">
          <thead className="border-b border-border bg-muted text-left">
            <tr>
              {COLUMNS.map((c) => (
                <th key={c} className="px-3 py-3 font-semibold whitespace-nowrap">
                  {c}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.id} className="border-b border-border align-top last:border-0">
                <td className="px-3 py-2.5">{r.student?.name}</td>
                <td className="px-3 py-2.5">{r.student?.applicationId}</td>
                <td className="px-3 py-2.5 whitespace-nowrap">{formatRupees(r.verifiedNeed)}</td>
                <td className="px-3 py-2.5 whitespace-nowrap">{formatRupees(r.funded)}</td>
                <td className="px-3 py-2.5 whitespace-nowrap">{formatRupees(r.remaining)}</td>
                <td className="px-3 py-2.5 whitespace-nowrap">{r.fundingStatus || EMPTY}</td>
                <td className="px-3 py-2.5">{r.sponsorCount ?? EMPTY}</td>
                <td className="px-3 py-2.5">{r.pendingNotes ?? EMPTY}</td>
                <td className="px-3 py-2.5">
                  <ViewButton to={detailsPath(r.id)} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Phone: cards */}
      <ul className="space-y-3 md:hidden">
        {rows.map((r) => (
          <li key={r.id} className="rounded-lg border border-border bg-background p-4">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="truncate font-medium">{r.student?.name}</p>
                <p className="text-xs text-muted-foreground">
                  {r.student?.applicationId} · {r.fundingStatus}
                </p>
                <p className="mt-1 text-xs text-muted-foreground">
                  Funded {formatRupees(r.funded)} of {formatRupees(r.verifiedNeed)} · {r.sponsorCount}{' '}
                  sponsors
                </p>
              </div>
              <ViewButton to={detailsPath(r.id)} />
            </div>
          </li>
        ))}
      </ul>
    </>
  )
}

export default SponsorTable
