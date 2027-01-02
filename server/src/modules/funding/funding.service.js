import { HttpError } from '../../middleware/error.js'
import { inTransaction, prisma } from '../../prisma/client.js'
import { applicationRepository } from '../application/application.repository.js'

const isConfirmed = { status: 'CONFIRMED' }

export const fundingService = {
  // Students never see who the sponsor is, so donations and donors are not loaded.
  async get(user) {
    const {
      id: applicationId,
      verifiedNeed,
      fundedAmount,
      batch,
    } = await applicationRepository.getCurrent(user.id)
    const [received, payouts] = await Promise.all([
      prisma.allocation.findMany({
        where: { applicationId, ...isConfirmed },
        orderBy: { createdAt: 'asc' },
        select: {
          id: true,
          amount: true,
          createdAt: true,
          thankYouNote: { select: { id: true, message: true, status: true, sentAt: true } },
        },
      }),
      prisma.payout.findMany({
        where: { applicationId },
        select: { instalmentId: true, amount: true, status: true, updatedAt: true },
      }),
    ])

    return {
      verifiedNeed,
      fundedAmount,
      remaining: verifiedNeed === null ? null : verifiedNeed - fundedAmount,
      received,
      instalments: (batch?.instalments ?? []).map(({ id, instalmentNo, amount, dueDate }) => ({
        id,
        instalmentNo,
        amount,
        dueDate,
        payout: payouts.find(({ instalmentId }) => instalmentId === id) ?? null,
      })),
    }
  },

  // Sends the note that admin wrote. It reaches the donor through the Outbox.
  async sendThankYou(user, noteId) {
    await inTransaction(async (tx) => {
      const { count } = await tx.thankYouNote.updateMany({
        where: {
          id: noteId,
          status: 'READY',
          allocation: { ...isConfirmed, application: { student: { userId: user.id } } },
        },
        data: { status: 'SENT', sentAt: new Date(), sentById: user.id },
      })
      if (count === 0) throw new HttpError(404, 'No note is waiting to be sent')
      await tx.outbox.create({ data: { type: 'THANK_YOU_NOTE', payload: { thankYouNoteId: noteId } } })
    })
    return this.get(user)
  },
}
