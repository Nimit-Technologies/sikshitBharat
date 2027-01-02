import { Link } from 'react-router-dom'
import { Button } from '@/shared/components/ui/button'
import Pagination from '@/features/admin/components/list/Pagination'
import StatusChange from '@/features/admin/components/status/StatusChange'

// Progress review: the three reports (Monthly updates, Missing updates, Final outcomes),
// each with its own pagination. Self-contained; it does no data fetching or filtering,
// the page passes everything in as props.
//
// Props:
//   monthly       { rows: [{ id, student: { id, name }, month, attendancePercent, averageScorePercent, status }],
//                   page, pageSize, total, onPageChange }
//   missing       { rows: [{ id, student: { id, name, applicationId }, month }], page, pageSize, total, onPageChange }
//   outcomes      { rows: [{ id, student: { id, name }, examAttempted, qualified }], page, pageSize, total, onPageChange }
//   detailsPath   (studentId, month?) => URL of the student's progress details, used by "View"
//   statusOptions statuses offered in the status popup, e.g. ['Active', 'At risk', 'Dropped']
//   onStatusChange  (row, status, remark) => void; makes the Monthly updates status clickable

const EMPTY = '—'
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

const ViewButton = ({ to }) => (
  <Button variant="outline" size="lg" asChild>
    <Link to={to}>View</Link>
  </Button>
)

// One report: heading, optional note, table (or empty message) and pagination.
// columns: [{ header, cell: (row) => node }]
const Report = ({ title, note, columns, report = {}, emptyText }) => {
  const rows = report.rows ?? []

  return (
    <div className="flex min-w-0 flex-col rounded-xl border border-border bg-background p-4 sm:p-5">
      <h2 className="font-semibold">{title}</h2>
      {note && <p className="mt-1 text-sm text-muted-foreground">{note}</p>}

      <div className="mt-3 flex-1">
        {rows.length === 0 ? (
          <p className="rounded-lg border border-border p-6 text-center text-sm text-muted-foreground">
            {emptyText}
          </p>
        ) : (
          <div className="overflow-x-auto rounded-lg border border-border">
            <table className="w-full text-sm">
              <thead className="border-b border-border bg-muted text-left">
                <tr>
                  {columns.map((c) => (
                    <th key={c.header} className="px-3 py-3 font-semibold">
                      {c.header}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.map((row) => (
                  <tr key={row.id} className="border-b border-border align-top last:border-0">
                    {columns.map((c) => (
                      <td key={c.header} className="px-3 py-2.5">
                        {c.cell(row)}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {report.total > 0 && (
        <Pagination
          className="mt-4"
          page={report.page}
          pageSize={report.pageSize}
          total={report.total}
          onPageChange={report.onPageChange}
        />
      )}
    </div>
  )
}

const ProgressReviewReports = ({
  monthly,
  missing,
  outcomes,
  detailsPath,
  statusOptions,
  onStatusChange,
}) => {
  const monthlyColumns = [
    { header: 'Student', cell: (r) => r.student?.name },
    { header: 'Month', cell: (r) => formatMonth(r.month) },
    { header: 'Attendance %', cell: (r) => percent(r.attendancePercent) },
    { header: 'Average score %', cell: (r) => percent(r.averageScorePercent) },
    {
      header: 'Status',
      cell: (r) => (
        <StatusChange
          status={r.status}
          options={statusOptions}
          subtitle={r.student?.name}
          onChange={onStatusChange && ((status, remark) => onStatusChange(r, status, remark))}
        />
      ),
    },
    { header: 'Action', cell: (r) => <ViewButton to={detailsPath(r.student.id, r.month)} /> },
  ]

  const missingColumns = [
    { header: 'Student', cell: (r) => r.student?.name },
    { header: 'Application ID', cell: (r) => r.student?.applicationId },
    { header: 'Month', cell: (r) => formatMonth(r.month) },
    { header: 'Action', cell: (r) => <ViewButton to={detailsPath(r.student.id)} /> },
  ]

  const outcomeColumns = [
    { header: 'Student', cell: (r) => r.student?.name },
    { header: 'Exam attempted', cell: (r) => yesNo(r.examAttempted) },
    { header: 'Qualified', cell: (r) => yesNo(r.qualified) },
    { header: 'Action', cell: (r) => <ViewButton to={detailsPath(r.student.id)} /> },
  ]

  return (
    <div className="space-y-5">
      <Report
        title="Monthly updates"
        columns={monthlyColumns}
        report={monthly}
        emptyText="No monthly updates match these filters."
      />

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
        <Report
          title="Missing updates"
          note="Active students with no entry by the 7th of the month."
          columns={missingColumns}
          report={missing}
          emptyText="No missing updates."
        />
        <Report
          title="Final outcomes"
          columns={outcomeColumns}
          report={outcomes}
          emptyText="No final outcomes yet."
        />
      </div>
    </div>
  )
}

export default ProgressReviewReports
