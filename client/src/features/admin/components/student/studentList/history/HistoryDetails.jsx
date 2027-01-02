// History tab: the whole design, self-contained and view only. It does no data
// fetching; the page passes everything in as props.
//
// Props:
//   title     heading, e.g. "Tab 10 · History"
//   changes   [{ id, from, to, by: { name, role }, at: ISO date-time }]   every status change

const EMPTY = '—'

// '2026-11-02T14:35:00' → '02/11/2026 14:35'
function formatDateTime(iso) {
  if (!iso) return EMPTY
  const [y, m, d] = iso.slice(0, 10).split('-')
  const time = iso.slice(11, 16)
  return `${d}/${m}/${y}${time ? ` ${time}` : ''}`
}

const COLUMNS = ['Status change', 'By', 'When']

const HistoryDetails = ({ title = 'History', changes = [] }) => {
  return (
    <div>
      <h2 className="mb-4 font-semibold">{title}</h2>

      <div className="overflow-x-auto rounded-lg border border-border">
        <table className="w-full min-w-[520px] text-sm">
          <thead className="border-b border-border bg-muted text-left">
            <tr>
              {COLUMNS.map((col) => (
                <th key={col} className="w-1/3 px-3 py-2.5 font-semibold">
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {changes.length === 0 ? (
              <tr>
                <td colSpan={COLUMNS.length} className="px-3 py-6 text-center text-muted-foreground">
                  No status changes yet.
                </td>
              </tr>
            ) : (
              changes.map((change) => (
                <tr key={change.id} className="border-b border-border last:border-0">
                  <td className="px-3 py-2.5">{change.from ? `${change.from} → ${change.to}` : change.to}</td>
                  <td className="px-3 py-2.5">
                    {change.by?.name ?? EMPTY}
                    {change.by?.role && <span className="text-muted-foreground"> · {change.by.role}</span>}
                  </td>
                  <td className="px-3 py-2.5">{formatDateTime(change.at)}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default HistoryDetails
