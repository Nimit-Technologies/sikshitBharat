import { clerkMiddleware, getAuth } from '@clerk/express'
import { env } from '../config/env.js'
import { authService } from '../modules/auth/auth.service.js'
import { HttpError } from './error.js'

// Parses the Clerk session (Bearer token or cookie) on every request.
// authorizedParties rejects tokens issued to any other site.
export const clerk = clerkMiddleware({ authorizedParties: env.CLIENT_URL })

export function getUserId(req) {
  const { userId } = getAuth(req)
  if (!userId) throw new HttpError(401, 'Unauthenticated')
  return userId
}

// Requires a signed-in user and loads their database row into res.locals.user.
export async function requireAuth(req, res, next) {
  const user = await authService.findByClerkId(getUserId(req))
  // The Clerk webhook creates the row; it can lag a moment behind sign-up.
  if (!user) throw new HttpError(403, 'User not set up yet')
  res.locals.user = user
  next()
}

// Use after requireAuth: allows only users with one of the given roles.
//   router.get('/', requireAuth, requireRole('ADMIN'), handler)
export function requireRole(...roles) {
  return (_req, res, next) => {
    if (!roles.includes(res.locals.user?.role)) throw new HttpError(403, 'Forbidden')
    next()
  }
}
