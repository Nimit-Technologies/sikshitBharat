import FilterBar from '@/shared/components/list/FilterBar'
import Pagination from '@/shared/components/list/Pagination'
import { useListControls } from '@/shared/hooks/useListControls'
import ChangeRequestTable from '@/features/admin/components/student/changeRequest/ChangeRequestTable'
import { useGetChangeRequestsQuery } from '@/features/admin/services/changeRequestApi'
import { CHANGE_REQUEST_STATUSES } from '@/features/admin/data/student/dummyChangeRequests'
import { TARGET_EXAMS } from '@/features/admin/data/student/dummyStudents'

const PAGE_SIZE = 10
const NO_REQUESTS = []
const detailsPath = (id) => `/admin-dashboard/change-requests/${id}`

const FILTERS = [
  { key: 'status', label: 'Status', options: CHANGE_REQUEST_STATUSES, getValue: (r) => r.status, span: 3 },
  {
    key: 'requestedExam',
    label: 'Requested exam',
    options: TARGET_EXAMS,
    getValue: (r) => r.requestedExam,
    span: 3,
  },
]

// Admin: exam switch requests, with filters and pagination.
// Fetches the list here and passes it to the design component as props.
const ChangeRequests = () => {
  const { data, isLoading, isError, refetch } = useGetChangeRequestsQuery()
  const list = useListControls(data ?? NO_REQUESTS, { filters: FILTERS, pageSize: PAGE_SIZE })

  return (
    <section className="space-y-5 px-4 pb-6 sm:px-6 lg:px-8">
      {/* <p className="text-sm text-muted-foreground">
        Exam switch requests. Allowed once per year, before any fee is paid.
      </p> */}

      <FilterBar filters={FILTERS} values={list.values} onChange={list.setFilter} />

      {isLoading ? (
        <p className="py-8 text-center text-sm text-muted-foreground">Loading change requests…</p>
      ) : isError ? (
        <div className="space-y-2 py-8 text-center text-sm">
          <p className="text-muted-foreground">Could not load change requests.</p>
          <button type="button" onClick={refetch} className="cursor-pointer underline">
            Try again
          </button>
        </div>
      ) : (
        <>
          <ChangeRequestTable requests={list.pageItems} detailsPath={detailsPath} />
          <Pagination
            page={list.page}
            pageSize={list.pageSize}
            total={list.total}
            onPageChange={list.setPage}
          />
        </>
      )}
    </section>
  )
}

export default ChangeRequests
