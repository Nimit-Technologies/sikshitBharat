// Helpers for searchable, filterable, paginated lists. Used by useListControls.

// A filter config (see FilterBar):
//   { key, label, options, getValue?, dependsOn?, span? }
// getValue(item) returns the value compared against the selected option;
// without it, item[key] is used.
export function getFilterValue(filter, item) {
  const value = filter.getValue ? filter.getValue(item) : item[filter.key]
  return value == null ? '' : String(value)
}

// Keeps items whose search text contains the query (case-insensitive).
export function searchItems(items, query, getSearchText) {
  const q = query.trim().toLowerCase()
  if (!q || !getSearchText) return items
  return items.filter((item) => getSearchText(item).toLowerCase().includes(q))
}

// Keeps items that match every selected filter. An empty value means "All".
export function applyFilters(items, filters, values) {
  const active = filters.filter((f) => values[f.key])
  if (!active.length) return items
  return items.filter((item) => active.every((f) => getFilterValue(f, item) === values[f.key]))
}

// Sorted, de-duplicated options built from the data, e.g. every state in the list.
export function uniqueOptions(items, getValue) {
  const set = new Set(items.map(getValue).filter((v) => v != null && v !== ''))
  return [...set].sort((a, b) => String(a).localeCompare(String(b)))
}

// Page numbers to show, with '…' for gaps: 1 … 4 5 6 … 10
export function getPageNumbers(current, totalPages, siblings = 1) {
  const pages = []
  for (let p = 1; p <= totalPages; p++) {
    if (p === 1 || p === totalPages || Math.abs(p - current) <= siblings) pages.push(p)
    else if (pages[pages.length - 1] !== '…') pages.push('…')
  }
  return pages
}
