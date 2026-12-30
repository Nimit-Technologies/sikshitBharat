import { useMemo } from 'react'
import useAccount from '@/features/auth/hooks/useAccount'
import { useGetApplicationQuery, useGetMeQuery } from '@/features/student/api'
import { toStudent } from '@/features/student/lib/mappers'

// The signed-in student and their application, as the screens show them (see lib/mappers.js).
// Only for screens inside StudentSession, which loads both before showing them.
export default function useStudent() {
  const { firstName, lastName, email } = useAccount()
  const { data: me } = useGetMeQuery()
  const { data: application } = useGetApplicationQuery(undefined, { skip: !me.user.role })

  return useMemo(
    () => toStudent({ me, application: application ?? null, account: { firstName, lastName, email } }),
    [me, application, firstName, lastName, email],
  )
}
