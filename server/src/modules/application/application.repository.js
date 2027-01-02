import { HttpError } from '../../middleware/error.js'
import { inTransaction, prisma } from '../../prisma/client.js'

// Everything the student may see of their application. File keys, donors and staff are left out.
const include = {
  student: { include: { address: true, guardian: true } },
  eligibilityCheck: true,
  consent: true,
  education: { include: { schoolAddress: true } },
  feeComponents: { orderBy: { createdAt: 'asc' } },
  batch: {
    include: {
      course: { include: { institute: { include: { address: true } } } },
      instalments: { orderBy: { instalmentNo: 'asc' } },
    },
  },
  documents: {
    select: {
      id: true,
      type: true,
      status: true,
      source: true,
      certificateNo: true,
      incomeProofType: true,
      annualIncome: true,
      issueDate: true,
      createdAt: true,
      updatedAt: true,
    },
  },
  instituteRequests: { orderBy: { createdAt: 'desc' } },
  examSwitchRequests: { omit: { decidedById: true }, orderBy: { createdAt: 'desc' } },
  infoRequests: { omit: { verifierId: true }, orderBy: { createdAt: 'desc' } },
  statusHistory: { omit: { changedById: true }, orderBy: { createdAt: 'asc' } },
}

const CHANGED = 'The application was changed at the same time. Reload and try again.'

const addHistory = (tx, application, toStatus, { changedById = null, reason = null } = {}) =>
  tx.applicationStatusHistory.create({
    data: { applicationId: application.id, fromStatus: application.status, toStatus, changedById, reason },
  })

// The only place that loads an application and changes its row.
export const applicationRepository = {
  // The student's latest application, or null. A draft past its 30 days is closed here.
  async findCurrent(userId) {
    const application = await prisma.application.findFirst({
      where: { student: { userId } },
      orderBy: { createdAt: 'desc' },
      include,
    })
    if (application?.status !== 'DRAFT' || application.draftExpiresAt > new Date()) return application

    await inTransaction(async (tx) => {
      const { count } = await tx.application.updateMany({
        where: { id: application.id, status: 'DRAFT', draftExpiresAt: { lte: new Date() } },
        data: { status: 'EXPIRED', version: { increment: 1 } },
      })
      // 0 when another request closed it first.
      if (count) await addHistory(tx, application, 'EXPIRED', { reason: 'Not submitted in time' })
    })
    return this.findCurrent(userId)
  },

  async getCurrent(userId) {
    const application = await this.findCurrent(userId)
    if (!application) throw new HttpError(404, 'You have no application yet')
    return application
  },

  // Fails if the row changed since `application` was read.
  async update(tx, application, data) {
    const { count } = await tx.application.updateMany({
      where: { id: application.id, version: application.version },
      data: { ...data, version: { increment: 1 } },
    })
    if (count === 0) throw new HttpError(409, CHANGED)
  },

  async changeStatus(tx, application, toStatus, data, history) {
    await this.update(tx, application, { ...data, status: toStatus })
    await addHistory(tx, application, toStatus, history)
  },

  // For writes that leave the application row alone: holds it until the transaction ends, and fails
  // if its status changed since `application` was read.
  async lock(tx, application) {
    const [row] = await tx.$queryRaw`
      SELECT "status"::text AS "status" FROM "Application" WHERE "id" = ${application.id} FOR UPDATE`
    if (row?.status !== application.status) throw new HttpError(409, CHANGED)
  },
}
