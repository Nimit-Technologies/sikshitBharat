import { todayInIndia } from '../../lib/date.js'

// Prisma filter: a batch can be joined until it ends.
export const openBatches = () => ({ endDate: { gt: todayInIndia() } })
