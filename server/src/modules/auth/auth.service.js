import { prisma } from '../../prisma/client.js'

export const authService = {
  findByClerkId(clerkId) {
    return prisma.user.findUnique({ where: { clerkId } })
  },

  // u is the `data` object of a Clerk user.created / user.updated event.
  async upsertFromClerk(u) {
    const email = u.email_addresses?.find((e) => e.id === u.primary_email_address_id)?.email_address ?? null
    const name = [u.first_name, u.last_name].filter(Boolean).join(' ') || null
    // The phone is not taken from Clerk: it is verified by our own OTP (student
    // module), and copying Clerk's empty value would erase it on every update.
    const data = { email, name }
    return prisma.user.upsert({ where: { clerkId: u.id }, create: { clerkId: u.id, ...data }, update: data })
  },

  async deleteByClerkId(clerkId) {
    await prisma.user.deleteMany({ where: { clerkId } })
  },
}
