// One line of a list: title and detail on the left, status or action on the right.
const PanelRow = ({ title, detail, hasDivider = true, children }) => (
  <div
    className={`flex items-center justify-between gap-3 py-2.5 ${hasDivider ? 'border-b border-gray-100' : ''}`}
  >
    <div className="min-w-0">
      <div className="text-sm font-medium text-student-ink">{title}</div>
      {detail && <div className="mt-0.5 text-[13px] text-student-muted">{detail}</div>}
    </div>

    {children && <div className="flex shrink-0 items-center gap-2.5">{children}</div>}
  </div>
)

export default PanelRow
