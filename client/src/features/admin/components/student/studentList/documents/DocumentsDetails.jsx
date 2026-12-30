// Documents tab: the whole design, self-contained. It does no data fetching;
// the page passes everything in as props.
//
// Props:
//   title       heading, e.g. "Tab 7 · Documents"
//   documents   [{ id, name, extraFields, status: 'Verified' | 'Pending' | 'Rejected',
//                  source: 'DigiLocker' | 'Upload', uploadedAt, duplicate, remark, url }]
//   onView, onVerify, onReject
//               called with the document by the row actions; an action without its handler is disabled

const EMPTY = '—'

// '2026-11-02' → '02/11/2026'
function formatDate(iso) {
  if (!iso) return EMPTY
  const [y, m, d] = iso.slice(0, 10).split('-')
  return `${d}/${m}/${y}`
}

const COLUMNS = ['Document', 'Status', 'Source', 'Uploaded at', 'Duplicate file', 'Actions']

const ActionLink = ({ onClick, children }) => (
  <button
    type="button"
    onClick={onClick}
    disabled={!onClick}
    title={onClick ? undefined : 'Not connected yet'}
    className="cursor-pointer hover:underline disabled:cursor-default disabled:text-muted-foreground disabled:no-underline"
  >
    {children}
  </button>
)

const DocumentsDetails = ({ title = 'Documents', documents = [], onView, onVerify, onReject }) => {
  return (
    <div>
      <h2 className="mb-4 font-semibold">{title}</h2>

      <div className="overflow-x-auto rounded-lg border border-border">
        <table className="w-full min-w-[720px] text-sm">
          <thead className="border-b border-border bg-muted text-left">
            <tr>
              {COLUMNS.map((col) => (
                <th key={col} className="px-3 py-2.5 font-semibold">
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {documents.length === 0 ? (
              <tr>
                <td colSpan={COLUMNS.length} className="px-3 py-6 text-center text-muted-foreground">
                  No documents uploaded yet.
                </td>
              </tr>
            ) : (
              documents.map((doc) => (
                <tr key={doc.id} className="border-b border-border align-top last:border-0">
                  <td className="px-3 py-2.5">{doc.name}</td>
                  {/* <td className="px-3 py-2.5">{doc.extraFields || EMPTY}</td> */}
                  <td className="px-3 py-2.5">
                    {doc.status}
                    {doc.status === 'Rejected' && doc.remark && (
                      <span className="block text-xs text-muted-foreground">{doc.remark}</span>
                    )}
                  </td>
                  <td className="px-3 py-2.5">{doc.source}</td>
                  <td className="px-3 py-2.5">{formatDate(doc.uploadedAt)}</td>
                  <td className="px-3 py-2.5">{doc.duplicate ? 'Flagged' : 'No'}</td>
                  <td className="px-3 py-2.5 whitespace-nowrap">
                    <ActionLink onClick={onView && (() => onView(doc))}>View</ActionLink>
                    {' · '}
                    <ActionLink onClick={onVerify && (() => onVerify(doc))}>Verify</ActionLink>
                    {' · '}
                    <ActionLink onClick={onReject && (() => onReject(doc))}>Reject</ActionLink>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default DocumentsDetails
