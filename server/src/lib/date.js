// Dates without a time are stored as midnight UTC. "Today" always means today in India,
// whatever time zone the server runs in.
const INDIA_OFFSET_MS = 5.5 * 60 * 60 * 1000

export function todayInIndia(now = new Date()) {
  const india = new Date(now.getTime() + INDIA_OFFSET_MS)
  return new Date(Date.UTC(india.getUTCFullYear(), india.getUTCMonth(), india.getUTCDate()))
}

export const startOfMonth = (date) => new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), 1))

export function getAge(dob, today = todayInIndia()) {
  const hadBirthday =
    today.getUTCMonth() > dob.getUTCMonth() ||
    (today.getUTCMonth() === dob.getUTCMonth() && today.getUTCDate() >= dob.getUTCDate())
  return today.getUTCFullYear() - dob.getUTCFullYear() - (hadBirthday ? 0 : 1)
}
