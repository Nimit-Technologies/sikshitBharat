import { Link } from 'react-router-dom'
import { Button } from '@/shared/components/ui/button'

// Change requests list: table on tablet and desktop, cards on phone. Self-contained;
// it does no data fetching, the page passes everything in as props.
//
// Props:
//   requests      [{ id, requestedAt, currentExam, requestedExam, feePaid, status, student: { name } }]
//   detailsPath   (id) => URL of the request's details page, used by "View"

const EMPTY = '—'

// '2026-12-10' → '10/12/2026'
function formatDate(iso) {
  if (!iso) return EMPTY
  const [y, m, d] = iso.slice(0, 10).split('-')
  return `${d}/${m}/${y}`
}

const yesNo = (value) => (value ? 'Yes' : 'No')

const COLUMNS = ['Student', 'Current exam', 'Requested exam', 'Request date', 'Fee paid', 'Action']

const ViewButton = ({ to }) => (
  <Button variant="outline" size="lg" asChild>
    <Link to={to}>View</Link>
  </Button>
)

const ChangeRequestTable = ({ requests = [], detailsPath }) => {
  if (requests.length === 0) {
    return (
      <div className="rounded-lg border border-border bg-background p-8 text-center text-sm text-muted-foreground">
        No change requests match these filters.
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
                <th key={c} className="px-3 py-3 font-semibold">
                  {c}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {requests.map((r) => (
              <tr key={r.id} className="border-b border-border align-top last:border-0">
                <td className="px-3 py-2.5">{r.student?.name}</td>
                <td className="px-3 py-2.5">{r.currentExam}</td>
                <td className="px-3 py-2.5">{r.requestedExam}</td>
                <td className="px-3 py-2.5">{formatDate(r.requestedAt)}</td>
                <td className="px-3 py-2.5">{yesNo(r.feePaid)}</td>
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
        {requests.map((r) => (
          <li key={r.id} className="rounded-lg border border-border bg-background p-4">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="truncate font-medium">{r.student?.name}</p>
                <p className="text-xs text-muted-foreground">
                  {r.currentExam} → {r.requestedExam} · {formatDate(r.requestedAt)}
                </p>
                <p className="mt-1 text-xs text-muted-foreground">Fee paid: {yesNo(r.feePaid)}</p>
              </div>
              <ViewButton to={detailsPath(r.id)} />
            </div>
          </li>
        ))}
      </ul>
    </>
  )
}

export default ChangeRequestTable
