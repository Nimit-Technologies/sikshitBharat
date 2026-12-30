// Formatting helpers for the read-only fields on the student profile tabs.

export const EMPTY = '—'

// '2008-04-12' → '12/04/2008'
export function formatDate(iso) {
  if (!iso) return EMPTY
  const [y, m, d] = iso.slice(0, 10).split('-')
  return `${d}/${m}/${y}`
}

export function withVerified(value, verified, label = 'verified') {
  if (!value) return EMPTY
  return verified ? `${value} · ${label}` : value
}

export function yesNo(value) {
  if (value === true) return 'Yes'
  if (value === false) return 'No'
  return EMPTY
}
