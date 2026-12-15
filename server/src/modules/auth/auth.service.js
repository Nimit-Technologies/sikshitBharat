import { prisma } from '../../prisma/client.js'

export const authService = {
  findByClerkId(clerkId) {
    return prisma.user.findUnique({ where: { clerkId } })
  },

  // u is the `data` object of a Clerk user.created / user.updated event.
  async upsertFromClerk(u) {
    const email = u.email_addresses?.find((e) => e.id === u.primary_email_address_id)?.email_address ?? null
    const phone = u.phone_numbers?.find((p) => p.id === u.primary_phone_number_id)?.phone_number ?? null
    const name = [u.first_name, u.last_name].filter(Boolean).join(' ') || null
    const data = { email, phone, name }
    return prisma.user.upsert({ where: { clerkId: u.id }, create: { clerkId: u.id, ...data }, update: data })
  },

  async deleteByClerkId(clerkId) {
    await prisma.user.deleteMany({ where: { clerkId } })
  },
}
