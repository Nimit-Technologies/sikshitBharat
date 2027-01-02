import { useMemo, useState } from 'react'
import FilterBar from '@/features/admin/components/list/FilterBar'
import { applyFilters } from '@/features/admin/lib/listUtils'
import ProgressReviewReports from '@/features/admin/components/student/progressReview/ProgressReviewReports'
import { useGetProgressReviewQuery } from '@/features/admin/services/progressReviewApi'
import { PROGRESS_STATUSES } from '@/features/admin/data/student/dummyProgressReview'
import { TARGET_EXAMS } from '@/features/admin/data/student/dummyStudents'

const PAGE_SIZE = 5
const NO_ROWS = []
const MONTH_NAMES = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

// 'YYYY-MM' of this month and of the month before it.
const toYearMonth = (date) => `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`
const now = new Date()
const THIS_MONTH = toYearMonth(now)
const LAST_MONTH = toYearMonth(new Date(now.getFullYear(), now.getMonth() - 1, 1))

function monthLabel(yearMonth) {
  if (yearMonth === THIS_MONTH) return 'This month'
  if (yearMonth === LAST_MONTH) return 'Last month'
  const [y, m] = yearMonth.split('-')
  return `${MONTH_NAMES[Number(m) - 1]} ${y}`
}

const detailsPath = (studentId, month) =>
  `/admin-dashboard/progress-review/${studentId}${month ? `?month=${month}` : ''}`

// Filters each report uses. Month and status do not apply to final outcomes.
const MONTH = { key: 'month', label: 'Month', getValue: (r) => r.month, span: 2 }
const EXAM = {
  key: 'exam',
  label: 'Target exam',
  options: TARGET_EXAMS,
  getValue: (r) => r.student?.exam,
  span: 2,
}
const STATUS = {
  key: 'status',
  label: 'Status',
  options: PROGRESS_STATUSES,
  getValue: (r) => r.status,
  span: 2,
}

const paginate = (rows, page) => rows.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)

// Progress status is per student, so a change applies to all of that student's rows.
const withChangedStatus = (rows, changed) =>
  rows.map((r) => (changed[r.student.id] ? { ...r, status: changed[r.student.id] } : r))

// Admin: monthly progress of students in coaching, in three reports.
// Fetches the data here, filters and paginates it, and passes it to the design component as props.
const ProgressReview = () => {
  const { data, isLoading, isError, refetch } = useGetProgressReviewQuery()
  const [chosen, setChosen] = useState({})
  const [pages, setPages] = useState({ monthly: 1, missing: 1, outcomes: 1 })
  // Status changed from the popup, by student id. Kept on screen until the API is connected.
  const [changedStatus, setChangedStatus] = useState({})

  const monthly = useMemo(
    () => withChangedStatus(data?.monthlyUpdates ?? NO_ROWS, changedStatus),
    [data, changedStatus],
  )
  const missing = useMemo(
    () => withChangedStatus(data?.missingUpdates ?? NO_ROWS, changedStatus),
    [data, changedStatus],
  )
  const outcomes = data?.finalOutcomes ?? NO_ROWS

  // Starts on the newest month with updates: early in a month, this month has none yet.
  const latestMonth = monthly.reduce((latest, r) => (r.month > latest ? r.month : latest), '') || THIS_MONTH
  const values = useMemo(() => ({ month: latestMonth, ...chosen }), [latestMonth, chosen])

  // Month options: every month in the data, plus this month, newest first.
  const filters = useMemo(() => {
    const months = [...new Set([THIS_MONTH, ...monthly.map((r) => r.month)])].sort().reverse()
    return [{ ...MONTH, options: months.map((m) => ({ value: m, label: monthLabel(m) })) }, EXAM, STATUS]
  }, [monthly])

  const filtered = useMemo(
    () => ({
      monthly: applyFilters(monthly, filters, values),
      missing: applyFilters(missing, filters, values),
      outcomes: applyFilters(outcomes, [EXAM], values),
    }),
    [monthly, missing, outcomes, filters, values],
  )

  const handleFilter = (key, value) => {
    setChosen((prev) => ({ ...prev, [key]: value }))
    setPages({ monthly: 1, missing: 1, outcomes: 1 })
  }

  const report = (key) => {
    const total = filtered[key].length
    // A status change can shorten a filtered list and remove its last page.
    const page = Math.min(pages[key], Math.max(1, Math.ceil(total / PAGE_SIZE)))
    return {
      rows: paginate(filtered[key], page),
      page,
      pageSize: PAGE_SIZE,
      total,
      onPageChange: (next) => setPages((prev) => ({ ...prev, [key]: next })),
    }
  }

  return (
    <section className="space-y-5 px-4 pb-6 sm:px-6 lg:px-8">
      <FilterBar filters={filters} values={values} onChange={handleFilter} />

      {isLoading ? (
        <p className="py-8 text-center text-sm text-muted-foreground">Loading progress review…</p>
      ) : isError ? (
        <div className="space-y-2 py-8 text-center text-sm">
          <p className="text-muted-foreground">Could not load progress review.</p>
          <button type="button" onClick={refetch} className="cursor-pointer underline">
            Try again
          </button>
        </div>
      ) : (
        <ProgressReviewReports
          monthly={report('monthly')}
          missing={report('missing')}
          outcomes={report('outcomes')}
          detailsPath={detailsPath}
          statusOptions={PROGRESS_STATUSES}
          // TODO: call the update-progress-status API here (row.student.id, status, remark) once the server has it.
          onStatusChange={(row, status) =>
            setChangedStatus((prev) => ({ ...prev, [row.student.id]: status }))
          }
        />
      )}
    </section>
  )
}

export default ProgressReview
