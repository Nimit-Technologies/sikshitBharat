import { useMemo, useState } from 'react'
import { applyFilters, searchItems } from '@/features/admin/lib/listUtils'

// State for a list page: search text, filter values and current page.
// Changing the search or a filter goes back to page 1; changing a filter
// clears any filter that `dependsOn` it (e.g. district when state changes).
//
//   const list = useListControls(items, { filters, getSearchText, pageSize: 10 })
//   <SearchInput value={list.query} onChange={list.setQuery} />
//   <FilterBar filters={filters} values={list.values} onChange={list.setFilter} />
//   list.pageItems.map(...)
//   <Pagination page={list.page} pageSize={list.pageSize} total={list.total} onPageChange={list.setPage} />
//
// Pass `filters` and `getSearchText` as stable references (useMemo, or defined outside the component).
export function useListControls(items, { filters = [], getSearchText, pageSize = 10 } = {}) {
  const [query, setQueryState] = useState('')
  const [values, setValues] = useState({})
  const [page, setPage] = useState(1)

  const setQuery = (q) => {
    setQueryState(q)
    setPage(1)
  }

  const setFilter = (key, value) => {
    setValues((prev) => {
      const next = { ...prev, [key]: value }
      for (const f of filters) if (f.dependsOn === key) next[f.key] = ''
      return next
    })
    setPage(1)
  }

  const reset = () => {
    setQueryState('')
    setValues({})
    setPage(1)
  }

  const filtered = useMemo(
    () => applyFilters(searchItems(items, query, getSearchText), filters, values),
    [items, query, getSearchText, filters, values],
  )

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize))
  const currentPage = Math.min(page, totalPages)
  const pageItems = filtered.slice((currentPage - 1) * pageSize, currentPage * pageSize)

  return {
    query,
    setQuery,
    values,
    setFilter,
    reset,
    page: currentPage,
    setPage,
    pageSize,
    total: filtered.length,
    filtered,
    pageItems,
  }
}
