import { useEffect, useRef, useState } from 'react'
import { useSelector } from 'react-redux'
import { Outlet } from 'react-router-dom'
import useLogOut from '@/features/auth/hooks/useLogOut'
import { useGetApplicationQuery, useGetMeQuery, useSaveEligibilityMutation } from '@/features/student/api'
import { hasAnswers } from '@/features/student/lib/eligibility'
import { fromAnswers } from '@/features/student/lib/mappers'
import { selectStudent } from '@/features/student/slice'
import { Button, ErrorNotice, ScreenCard } from '@/shared/components/common'

const RETRY_DELAY = 1500
const MAX_RETRIES = 8

const Message = ({ children, ...props }) => (
  <main className="student-screen min-h-screen bg-student-bg px-4 py-10 font-student text-student-ink">
    <div className="mx-auto max-w-[620px]">
      <ScreenCard {...props}>{children}</ScreenCard>
    </div>
  </main>
)

// Loads the student and their application before any signed-in screen opens, so useStudent always
// has them. The first time, it also saves the eligibility answers given before signing up.
const StudentSession = () => {
  const logOut = useLogOut('/student')
  const { answers } = useSelector(selectStudent)
  const [retries, setRetries] = useState(0)
  const hasStartedSaving = useRef(false)

  const me = useGetMeQuery()
  const role = me.data?.user.role
  const application = useGetApplicationQuery(undefined, { skip: role !== 'STUDENT' })
  const [saveEligibility, saving] = useSaveEligibilityMutation()

  // Just after sign-up the account can take a moment to reach our server.
  const isSettingUp = me.error?.status === 403 && retries < MAX_RETRIES
  const { refetch } = me
  useEffect(() => {
    if (!isSettingUp) return
    const timer = setTimeout(() => {
      setRetries((count) => count + 1)
      refetch()
    }, RETRY_DELAY)
    return () => clearTimeout(timer)
  }, [isSettingUp, retries, refetch])

  // The Terms box had to be ticked to get past the sign-in screen.
  const needsSaving = Boolean(me.data) && !role && hasAnswers(answers)
  useEffect(() => {
    if (!needsSaving || hasStartedSaving.current) return
    hasStartedSaving.current = true
    saveEligibility({ ...fromAnswers(answers), termsAccepted: true })
  }, [needsSaving, answers, saveEligibility])

  if (role && role !== 'STUDENT') {
    return (
      <Message
        title="This is not a student account"
        description="This Google account is already registered for another role. Use a different one to apply as a student."
        actions={<Button onClick={logOut}>Log out</Button>}
      />
    )
  }

  const error = me.data ? !application.data && application.error : !isSettingUp && me.error
  if (error) {
    const handleRetry = () => {
      setRetries(0)
      if (me.data) application.refetch()
      else refetch()
    }
    return (
      <Message
        title="We couldn’t open your account"
        actions={
          <>
            <Button variant="text" onClick={logOut}>
              Log out
            </Button>
            <Button onClick={handleRetry}>Try again</Button>
          </>
        }
      >
        <ErrorNotice error={error} />
      </Message>
    )
  }

  // If saving the answers fails, the screens ask for them again and show why.
  const isLoading = !me.data || (role ? application.data === undefined : needsSaving && !saving.isError)
  if (isLoading) {
    return (
      <p role="status" className="p-10 text-center font-student text-sm text-student-muted">
        Loading…
      </p>
    )
  }

  return <Outlet />
}

export default StudentSession
