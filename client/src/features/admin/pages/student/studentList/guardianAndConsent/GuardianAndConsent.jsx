import GuardianConsentDetails from '@/features/admin/components/student/studentList/guardianAndConsent/GuardianConsentDetails'
import { useGetStudentGuardianConsentQuery } from '@/features/admin/services/studentApi'

// Guardian and consent tab of the student profile.
// Fetches the data here and passes it to the design component as props.
const GuardianAndConsent = ({ student, tabNumber }) => {
  const { data, isLoading, isError, refetch } = useGetStudentGuardianConsentQuery(student.id)
  const title = tabNumber ? `Tab ${tabNumber} · Guardian and consent` : 'Guardian and consent'

  if (isLoading) {
    return <p className="py-8 text-center text-sm text-muted-foreground">Loading guardian and consent…</p>
  }

  if (isError) {
    return (
      <div className="space-y-2 py-8 text-center text-sm">
        <p className="text-muted-foreground">Could not load guardian and consent details.</p>
        <button type="button" onClick={refetch} className="cursor-pointer underline">
          Try again
        </button>
      </div>
    )
  }

  const formUrl = data.consent?.signedForm?.url
  const openConsentForm = formUrl ? () => window.open(formUrl, '_blank', 'noopener') : undefined

  return (
    <GuardianConsentDetails
      title={title}
      guardian={data.guardian}
      consent={data.consent}
      onViewConsentForm={openConsentForm}
    />
  )
}

export default GuardianAndConsent
