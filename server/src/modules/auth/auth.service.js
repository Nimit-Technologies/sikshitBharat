import { prisma } from '../../prisma/client.js'
import { HttpError } from '../../middleware/error.js'

// One account = one email + one phone + one role.
//   email: unique in the database, stored lowercased so P@x.com and p@x.com are the same account.
//   phone: unique in the database (see the student module's OTP flow).
//   role:  set once with assignRole() and never switched by the user afterwards.

const ROLE_LABELS = { STUDENT: 'a student', DONOR: 'a sponsor', VERIFIER: 'staff', ADMIN: 'staff' }

export const normalizeEmail = (email) => email?.trim().toLowerCase() || null

export const authService = {
  findByClerkId(clerkId) {
    return prisma.user.findUnique({ where: { clerkId } })
  },

  // u is the `data` object of a Clerk user.created / user.updated event.
  async upsertFromClerk(u) {
    const email = normalizeEmail(
      u.email_addresses?.find((e) => e.id === u.primary_email_address_id)?.email_address,
    )
    const name = [u.first_name, u.last_name].filter(Boolean).join(' ') || null
    // The phone is not taken from Clerk: it is verified by our own OTP (student
    // module), and copying Clerk's empty value would erase it on every update.
    const data = { email, name }
    try {
      return await prisma.user.upsert({
        where: { clerkId: u.id },
        create: { clerkId: u.id, ...data },
        update: data,
      })
    } catch (err) {
      // Another account already has this email, e.g. a row left behind when a
      // Clerk user was deleted and the user.deleted webhook was missed.
      if (err.code === 'P2002') {
        console.error(`Clerk user ${u.id}: email ${email} already belongs to another account`)
        throw new HttpError(409, 'This email is already used by another account')
      }
      throw err
    }
  },

  // Gives the user a role, only if they have none yet or already have this one.
  // The check and the write are one statement, so two requests at the same time
  // (e.g. student and sponsor sign-up in two tabs) cannot both win.
  // Pass `tx` to run it inside a transaction.
  async assignRole(userId, role, tx = prisma) {
    const { count } = await tx.user.updateMany({
      where: { id: userId, OR: [{ role: null }, { role }] },
      data: { role },
    })
    if (count === 0) {
      const current = await tx.user.findUnique({ where: { id: userId }, select: { role: true } })
      if (!current) throw new HttpError(404, 'User not found')
      throw new HttpError(
        409,
        `This account is already registered as ${ROLE_LABELS[current.role] ?? current.role}. ` +
          'Use a different email and mobile number for a new account.',
      )
    }
  },

  async deleteByClerkId(clerkId) {
    await prisma.user.deleteMany({ where: { clerkId } })
  },
}
