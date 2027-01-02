import { Button } from '@/shared/components/ui/button'
import { getPageNumbers } from '@/features/admin/lib/listUtils'
import { cn } from '@/shared/lib/utils'

// "Showing 1–10 of 24" on the left; Previous, page numbers, Next on the right.
// `page` starts at 1.
const Pagination = ({ page, pageSize, total, onPageChange, className }) => {
  const totalPages = Math.max(1, Math.ceil(total / pageSize))
  const from = total === 0 ? 0 : (page - 1) * pageSize + 1
  const to = Math.min(page * pageSize, total)

  return (
    <div className={cn('flex flex-col items-center justify-between gap-3 sm:flex-row', className)}>
      <p className="text-sm text-muted-foreground">
        Showing {from}–{to} of {total}
      </p>

      <nav aria-label="Pagination" className="flex flex-wrap items-center justify-center gap-2">
        <Button variant="outline" size="lg" disabled={page <= 1} onClick={() => onPageChange(page - 1)}>
          Previous
        </Button>

        {getPageNumbers(page, totalPages).map((p, i) =>
          p === '…' ? (
            <span key={`gap-${i}`} className="px-1 text-muted-foreground">
              …
            </span>
          ) : (
            <Button
              key={p}
              variant={p === page ? 'default' : 'outline'}
              size="icon-lg"
              aria-current={p === page ? 'page' : undefined}
              onClick={() => onPageChange(p)}
            >
              {p}
            </Button>
          ),
        )}

        <Button
          variant="outline"
          size="lg"
          disabled={page >= totalPages}
          onClick={() => onPageChange(page + 1)}
        >
          Next
        </Button>
      </nav>
    </div>
  )
}

export default Pagination
