export const toNumber = (value) => Number(String(value).replace(/[^\d.]/g, '')) || 0

export const formatRupees = (amount) => `₹${amount.toLocaleString('en-IN')}`

export const DATE_ERROR = 'Enter a real date as DD/MM/YYYY.'

// Reads DD/MM/YYYY. Returns null for anything that is not a real date.
export const parseDate = (value) => {
  const match = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(value.trim())
  if (!match) return null

  const [day, month, year] = match.slice(1).map(Number)
  const date = new Date(year, month - 1, day)
  return date.getMonth() === month - 1 && date.getDate() === day ? date : null
}

// "12/03/2009" → "12 Mar 2009". Text that is not a real date is returned as typed.
export const formatDate = (value) =>
  parseDate(value)?.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }) ?? value

// "29 Dec"
export const formatShortDate = (date) => date.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })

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
