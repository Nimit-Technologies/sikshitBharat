import FilterBar from '@/features/admin/components/list/FilterBar'
import Pagination from '@/features/admin/components/list/Pagination'
import { useListControls } from '@/features/admin/hooks/useListControls'
import SponsorTable from '@/features/admin/components/student/sponsors/SponsorTable'
import { useGetSponsorListQuery } from '@/features/admin/services/sponsorApi'
import { FUNDING_STATUSES } from '@/features/admin/data/student/dummySponsors'
import { TARGET_EXAMS } from '@/features/admin/data/student/dummyStudents'

const PAGE_SIZE = 10
const NO_ROWS = []
const detailsPath = (id) => `/admin-dashboard/sponsors/${id}`

const FILTERS = [
  { key: 'funding', label: 'Funding', options: FUNDING_STATUSES, getValue: (r) => r.fundingStatus, span: 2 },
  { key: 'exam', label: 'Target exam', options: TARGET_EXAMS, getValue: (r) => r.student?.exam, span: 2 },
  {
    key: 'notes',
    label: 'Thank-you notes',
    options: [
      { value: 'pending', label: 'Pending notes' },
      { value: 'none', label: 'No pending notes' },
    ],
    getValue: (r) => (r.pendingNotes > 0 ? 'pending' : 'none'),
    span: 2,
  },
]

// Admin: sponsors of every student whose need is verified, with filters and pagination.
// Fetches the list here and passes it to the design component as props.
const Sponsors = () => {
  const { data, isLoading, isError, refetch } = useGetSponsorListQuery()
  const list = useListControls(data ?? NO_ROWS, { filters: FILTERS, pageSize: PAGE_SIZE })

  return (
    <section className="space-y-5 px-4 pb-6 sm:px-6 lg:px-8">
      <FilterBar filters={FILTERS} values={list.values} onChange={list.setFilter} />

      {isLoading ? (
        <p className="py-8 text-center text-sm text-muted-foreground">Loading sponsors…</p>
      ) : isError ? (
        <div className="space-y-2 py-8 text-center text-sm">
          <p className="text-muted-foreground">Could not load sponsors.</p>
          <button type="button" onClick={refetch} className="cursor-pointer underline">
            Try again
          </button>
        </div>
      ) : (
        <>
          <SponsorTable rows={list.pageItems} detailsPath={detailsPath} />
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

export default Sponsors
