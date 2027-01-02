// "2027-04-01T…" → "2027-04", the month as the API's address uses it.
export const getMonthKey = (iso) => iso.slice(0, 7)

const getNextMonth = (key) => {
  const [year, month] = key.split('-').map(Number)
  return month === 12 ? `${year + 1}-01` : `${year}-${String(month + 1).padStart(2, '0')}`
}

const todayInIndia = () => new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Kolkata' })

// The 7th of the month after, as an ISO date.
export const getDueDate = (monthKey) => `${getNextMonth(monthKey)}-07`
export const isPastDue = (dueDate, today = todayInIndia()) => today > dueDate

// Months of the course up to now that have no submitted update, oldest first: ["2027-03", "2027-04"].
export const getPendingMonths = (batch, entries, today = todayInIndia()) => {
  const submitted = entries.filter(({ submittedAt }) => submittedAt).map(({ month }) => getMonthKey(month))
  const last = [getMonthKey(today), getMonthKey(batch.endDate)].sort()[0]

  const months = []
  for (let month = getMonthKey(batch.startDate); month <= last; month = getNextMonth(month)) {
    if (!submitted.includes(month)) months.push(month)
  }
  return months
}

// Points of a percentage chart, 660 wide and 70 high, from left to right.
export const getChartPoints = (values) =>
  values
    .map(
      (value, index) => `${Math.round((index * 660) / (values.length - 1))},${Math.round(68 - value * 0.66)}`,
    )
    .join(' ')
