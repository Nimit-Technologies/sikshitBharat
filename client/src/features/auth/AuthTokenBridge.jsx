import { useEffect } from 'react'
import { useAuth } from '@clerk/clerk-react'
import { setTokenGetter } from '@/shared/lib/authToken'

// Hands Clerk's getToken to the API layer (store/api.js).
export default function AuthTokenBridge() {
  const { getToken } = useAuth()
  useEffect(() => setTokenGetter(getToken), [getToken])
  return null
}
