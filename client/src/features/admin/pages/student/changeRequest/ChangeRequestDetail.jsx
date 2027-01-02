import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import ChangeRequestDetails from '@/features/admin/components/student/changeRequest/ChangeRequestDetails'
import { useGetChangeRequestQuery } from '@/features/admin/services/changeRequestApi'
import { CHANGE_REQUEST_STATUSES } from '@/features/admin/data/student/dummyChangeRequests'

const LIST_PATH = '/admin-dashboard/change-requests'
const profilePath = (studentId) => `/admin-dashboard/students/${studentId}`

// Admin: one change request.
// Fetches the data here and passes it to the design component as props.
// "Approve" and "Reject" stay disabled until their handlers (API mutations) are passed in.
const ChangeRequestDetail = () => {
  const { requestId } = useParams()
  const { data, isLoading, isError, error, refetch } = useGetChangeRequestQuery(requestId)
  // Status changed from the popup, by request id. Kept on screen until the API is connected.
  const [changedStatus, setChangedStatus] = useState({})

  if (isLoading) {
    return <p className="py-8 text-center text-sm text-muted-foreground">Loading change request…</p>
  }

  if (isError) {
    const notFound = error?.status === 404
    return (
      <section className="px-4 pb-6 sm:px-6 lg:px-8">
        <div className="space-y-3 rounded-xl border border-border bg-background p-8 text-center text-sm">
          <p className="text-muted-foreground">
            {notFound
              ? `No change request found with ID “${requestId}”.`
              : 'Could not load the change request.'}
          </p>
          <div className="flex justify-center gap-4">
            {!notFound && (
              <button type="button" onClick={refetch} className="cursor-pointer underline">
                Try again
              </button>
            )}
            <Link to={LIST_PATH} className="underline">
              Back to change requests
            </Link>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="px-4 pb-6 sm:px-6 lg:px-8">
      <ChangeRequestDetails
        request={{ ...data, status: changedStatus[requestId] ?? data.status }}
        profilePath={profilePath(data.student.id)}
        backPath={LIST_PATH}
        statusOptions={CHANGE_REQUEST_STATUSES}
        // TODO: call the update-request-status API here (status, remark) once the server has it.
        onStatusChange={(status) => setChangedStatus((prev) => ({ ...prev, [requestId]: status }))}
      />
    </section>
  )
}

export default ChangeRequestDetail
