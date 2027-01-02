import Pagination from '@/features/admin/components/list/Pagination'
import { useListControls } from '@/features/admin/hooks/useListControls'
import DropoutTable from '@/features/admin/components/student/dropOuts/DropoutTable'
import { useGetDropoutsQuery } from '@/features/admin/services/dropoutApi'

const PAGE_SIZE = 10
const NO_DROPOUTS = []
const detailsPath = (id) => `/admin-dashboard/dropouts/${id}`

// Admin: students with status Dropped, with pagination.
// Fetches the list here and passes it to the design component as props.
const Dropouts = () => {
  const { data, isLoading, isError, refetch } = useGetDropoutsQuery()
  const list = useListControls(data ?? NO_DROPOUTS, { pageSize: PAGE_SIZE })

  return (
    <section className="space-y-5 px-4 pb-6 sm:px-6 lg:px-8">
      {isLoading ? (
        <p className="py-8 text-center text-sm text-muted-foreground">Loading dropouts…</p>
      ) : isError ? (
        <div className="space-y-2 py-8 text-center text-sm">
          <p className="text-muted-foreground">Could not load dropouts.</p>
          <button type="button" onClick={refetch} className="cursor-pointer underline">
            Try again
          </button>
        </div>
      ) : (
        <>
          <DropoutTable dropouts={list.pageItems} detailsPath={detailsPath} />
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

export default Dropouts
