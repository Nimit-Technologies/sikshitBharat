import { useEffect } from 'react'
import { useAuth } from '@clerk/react'
import { ClerkOfflineError } from '@clerk/react/errors'
import { setTokenGetter } from '@/shared/lib/authToken'

// Hands Clerk's getToken to the API layer (store/api.js).
// Offline, getToken throws; send the request unauthenticated instead, as Core 2 did.
export default function AuthTokenBridge() {
  const { getToken } = useAuth()
  useEffect(
    () =>
      setTokenGetter(async () => {
        try {
          return await getToken()
        } catch (err) {
          if (ClerkOfflineError.is(err)) return null
          throw err
        }
      }),
    [getToken],
  )
  return null
}
