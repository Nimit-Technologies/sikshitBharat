import DocumentsDetails from '@/features/admin/components/student/studentList/documents/DocumentsDetails'
import { useGetStudentDocumentsQuery } from '@/features/admin/services/studentApi'

// Documents tab of the student profile.
// Fetches the data here and passes it to the design component as props.
// Verify / Reject stay disabled until their handlers (API mutations) are passed in.
const Documents = ({ student, tabNumber }) => {
  const { data, isLoading, isError, refetch } = useGetStudentDocumentsQuery(student.id)
  const title = tabNumber ? `Tab ${tabNumber} · Documents` : 'Documents'

  if (isLoading) {
    return <p className="py-8 text-center text-sm text-muted-foreground">Loading documents…</p>
  }

  if (isError) {
    return (
      <div className="space-y-2 py-8 text-center text-sm">
        <p className="text-muted-foreground">Could not load documents.</p>
        <button type="button" onClick={refetch} className="cursor-pointer underline">
          Try again
        </button>
      </div>
    )
  }

  // View opens the file once the API returns a URL for it (presigned, from private storage).
  const hasFiles = data.documents.some((d) => d.url)
  const viewDocument = hasFiles ? (doc) => doc.url && window.open(doc.url, '_blank', 'noopener') : undefined

  return <DocumentsDetails title={title} documents={data.documents} onView={viewDocument} />
}

export default Documents
