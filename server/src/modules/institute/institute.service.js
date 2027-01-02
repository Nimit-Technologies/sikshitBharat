import { HttpError } from '../../middleware/error.js'
import { prisma } from '../../prisma/client.js'
import { openBatches } from './institute.rules.js'

const contains = (value) => ({ contains: value, mode: 'insensitive' })

export const instituteService = {
  // Approved institutes in the state, with their courses and open batches for the exam.
  async list({ exam, state, search }) {
    const batches = openBatches()
    const institutes = await prisma.institute.findMany({
      where: {
        status: 'APPROVED',
        address: { state },
        courses: { some: { exam, batches: { some: batches } } },
        ...(search && { OR: [{ name: contains(search) }, { address: { city: contains(search) } }] }),
      },
      orderBy: { name: 'asc' },
      // shortcut: the first 50 only, add pages when a state has more institutes.
      take: 50,
      select: {
        id: true,
        name: true,
        address: { select: { city: true, district: true, state: true } },
        courses: {
          where: { exam, batches: { some: batches } },
          select: {
            id: true,
            name: true,
            exam: true,
            durationMonths: true,
            batches: {
              where: batches,
              orderBy: { startDate: 'asc' },
              include: {
                instalments: { orderBy: { instalmentNo: 'asc' } },
                _count: { select: { applications: { where: { status: 'ENROLLED' } } } },
              },
            },
          },
        },
      },
    })

    return institutes.map((institute) => ({
      ...institute,
      courses: institute.courses.map((course) => ({
        ...course,
        batches: course.batches.map(({ _count, ...batch }) => ({
          ...batch,
          seatsLeft: Math.max(0, batch.seats - _count.applications),
        })),
      })),
    }))
  },

  // An open batch of an approved institute in the state. Pass `tx` to run it inside a transaction.
  async getBatch(id, state, tx = prisma) {
    const batch = await tx.batch.findFirst({
      where: { id, ...openBatches(), course: { institute: { status: 'APPROVED', address: { state } } } },
      include: { course: true },
    })
    if (!batch) throw new HttpError(422, 'This batch is not available')
    return batch
  },
}
