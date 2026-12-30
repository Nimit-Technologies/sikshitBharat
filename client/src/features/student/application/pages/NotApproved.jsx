import { Navigate } from 'react-router-dom'
import { Button, Notice, ScreenCard } from '@/shared/components/common'
import { PanelRow } from '@/features/student/components/common'
import useStudent from '@/features/student/hooks/useStudent'
import { formatDate } from '@/features/student/lib/format'
import { getStatusPath } from '@/features/student/lib/paths'

const NotApproved = () => {
  const { application, status } = useStudent()
  if (status !== 'REJECTED') return <Navigate to={getStatusPath(status)} replace />

  const decision = application.statusHistory.findLast(({ toStatus }) => toStatus === 'REJECTED')

  return (
    <ScreenCard
      title="Your application was not approved"
      description={`Decided on ${formatDate(decision?.createdAt ?? application.updatedAt)} after verification.`}
      actions={<Button to="/student/review">View my application</Button>}
    >
      <Notice tone="danger">
        <strong>Reason:</strong> {application.rejectionReason ?? 'Contact support to learn why.'}
      </Notice>

      <p className="text-sm leading-normal text-student-muted">
        You can apply again next academic year if your situation changes. Your documents are kept as the law
        requires and are not shown to anyone else.
      </p>

      <PanelRow title="Think this is a mistake?" detail="Reply within 15 days with the right document.">
        {/* TODO: link the support page. */}
        <Button variant="link" className="disabled:opacity-100" disabled>
          Contact support
        </Button>
      </PanelRow>
    </ScreenCard>
  )
}

export default NotApproved
