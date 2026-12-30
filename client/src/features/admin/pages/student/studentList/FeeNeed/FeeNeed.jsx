import FeeNeedDetails from '@/features/admin/components/student/studentList/feeNeed/FeeNeedDetails'
import { useGetStudentFeeNeedQuery } from '@/features/admin/services/studentApi'

// Fee need tab of the student profile.
// Fetches the data here and passes it to the design component as props.
// "Set verified need" stays disabled until its handler (API mutation) is passed in.
const FeeNeed = ({ student, tabNumber }) => {
  const { data, isLoading, isError, refetch } = useGetStudentFeeNeedQuery(student.id)
  const title = tabNumber ? `Tab ${tabNumber} · Fee need` : 'Fee need'

  if (isLoading) {
    return <p className="py-8 text-center text-sm text-muted-foreground">Loading fee need…</p>
  }

  if (isError) {
    return (
      <div className="space-y-2 py-8 text-center text-sm">
        <p className="text-muted-foreground">Could not load fee need details.</p>
        <button type="button" onClick={refetch} className="cursor-pointer underline">
          Try again
        </button>
      </div>
    )
  }

  const proofUrl = data.supportingProof?.url
  const viewProof = proofUrl ? () => window.open(proofUrl, '_blank', 'noopener') : undefined

  return <FeeNeedDetails title={title} feeNeed={data} onViewProof={viewProof} />
}

export default FeeNeed
