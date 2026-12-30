export const toNumber = (value) => Number(String(value).replace(/[^\d.]/g, '')) || 0

export const formatRupees = (amount) => `₹${amount.toLocaleString('en-IN')}`

// The API counts money in paise.
export const toPaise = (rupees) => Math.round(toNumber(rupees) * 100)
export const formatPaise = (paise) => formatRupees(paise / 100)

export const DATE_ERROR = 'Enter a real date as DD/MM/YYYY.'

// Reads DD/MM/YYYY. Returns null for anything that is not a real date.
export const parseDate = (value) => {
  const match = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(value.trim())
  if (!match) return null

  const [day, month, year] = match.slice(1).map(Number)
  const date = new Date(year, month - 1, day)
  return date.getMonth() === month - 1 && date.getDate() === day ? date : null
}

// The API sends and expects dates as "2009-03-12", with or without a time.
export const toIsoDate = (value) => value.trim().split('/').reverse().join('-')
export const fromIsoDate = (iso) => (iso ? iso.slice(0, 10).split('-').reverse().join('/') : '')

const formatIso = (iso, options) =>
  iso ? new Date(iso).toLocaleDateString('en-GB', { timeZone: 'Asia/Kolkata', ...options }) : ''

// "29 Dec", "29 Dec 2026", "Dec 2026" and "December 2026"
export const formatDay = (iso) => formatIso(iso, { day: 'numeric', month: 'short' })
export const formatDate = (iso) => formatIso(iso, { day: 'numeric', month: 'short', year: 'numeric' })
export const formatShortMonth = (iso) => formatIso(iso, { month: 'short', year: 'numeric' })
export const formatMonth = (iso) => formatIso(iso, { month: 'long', year: 'numeric' })

// "Mar 2025" → "2025-03". Board results come out in one month, so the options are fixed.
export const toIsoMonth = (label) => `${label.slice(-4)}-03`

// The Indian academic year starts in April: "2026-27".
export const getAcademicYear = (today = new Date()) => {
  const start = today.getFullYear() - (today.getMonth() < 3 ? 1 : 0)
  return `${start}-${String(start + 1).slice(-2)}`
}

// Returns null for anything that is not a real date in the past.
export const getAge = (dateOfBirth, today = new Date()) => {
  const date = parseDate(dateOfBirth)
  if (!date || date > today) return null

  const hadBirthday =
    today.getMonth() > date.getMonth() ||
    (today.getMonth() === date.getMonth() && today.getDate() >= date.getDate())
  return today.getFullYear() - date.getFullYear() - (hadBirthday ? 0 : 1)
}

export const getPublicName = ({ firstName, lastName }) =>
  [firstName, lastName && `${lastName.charAt(0)}.`].filter(Boolean).join(' ')
