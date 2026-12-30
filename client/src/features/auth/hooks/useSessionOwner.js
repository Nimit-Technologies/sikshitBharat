import { useEffect } from 'react'
import { useAuth } from '@clerk/react'
import { useDispatch, useSelector } from 'react-redux'
import { endSession, selectOwnerId, setOwner } from '@/features/auth/slice'
import { api } from '@/store/api'

// Ties the work saved in this tab, and the data loaded from the API, to the signed-in user. Both are
// cleared when they sign out or someone else signs in. Work done before signing in has no owner yet, and goes to whoever signs in next.
export default function useSessionOwner() {
  const { isLoaded, userId } = useAuth()
  const ownerId = useSelector(selectOwnerId)
  const dispatch = useDispatch()

  useEffect(() => {
    if (!isLoaded) return
    if (ownerId && ownerId !== userId) {
      dispatch(endSession())
      dispatch(api.util.resetApiState())
    } else if (userId && !ownerId) dispatch(setOwner(userId))
  }, [isLoaded, userId, ownerId, dispatch])
}
