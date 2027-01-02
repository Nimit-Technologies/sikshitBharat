import { Link } from 'react-router-dom'
import { Button } from '@/shared/components/ui/button'

// Dropouts list: table on tablet and desktop, cards on phone. Self-contained;
// it does no data fetching, the page passes everything in as props.
//
// Props:
//   dropouts      [{ id, droppedAt, stage, student: { name, applicationId } }]
//   detailsPath   (id) => URL of the dropout's details page, used by "View"

const EMPTY = '—'

// '2026-11-28T10:15:00' → '28/11/2026'
function formatDate(iso) {
  if (!iso) return EMPTY
  const [y, m, d] = iso.slice(0, 10).split('-')
  return `${d}/${m}/${y}`
}

const COLUMNS = ['Student', 'Application ID', 'Dropped on', 'Stage when dropped', 'Action']

const ViewButton = ({ to }) => (
  <Button variant="outline" size="lg" asChild>
    <Link to={to}>View</Link>
  </Button>
)

const DropoutTable = ({ dropouts = [], detailsPath }) => {
  if (dropouts.length === 0) {
    return (
      <div className="rounded-lg border border-border bg-background p-8 text-center text-sm text-muted-foreground">
        No dropped students.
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
            {dropouts.map((d) => (
              <tr key={d.id} className="border-b border-border align-top last:border-0">
                <td className="px-3 py-2.5">{d.student?.name}</td>
                <td className="px-3 py-2.5">{d.student?.applicationId}</td>
                <td className="px-3 py-2.5">{formatDate(d.droppedAt)}</td>
                <td className="px-3 py-2.5">{d.stage || EMPTY}</td>
                <td className="px-3 py-2.5">
                  <ViewButton to={detailsPath(d.id)} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Phone: cards */}
      <ul className="space-y-3 md:hidden">
        {dropouts.map((d) => (
          <li key={d.id} className="rounded-lg border border-border bg-background p-4">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="truncate font-medium">{d.student?.name}</p>
                <p className="text-xs text-muted-foreground">
                  {d.student?.applicationId} · {formatDate(d.droppedAt)}
                </p>
                <p className="mt-1 text-xs text-muted-foreground">Stage: {d.stage || EMPTY}</p>
              </div>
              <ViewButton to={detailsPath(d.id)} />
            </div>
          </li>
        ))}
      </ul>
    </>
  )
}

export default DropoutTable
