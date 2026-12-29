// One line of a list: title and detail on the left, status or action on the right.
// On phones a long status moves below the text instead of squeezing it.
const PanelRow = ({ title, detail, hasDivider = true, children }) => (
  <div
    className={`flex flex-wrap items-center justify-between gap-x-3 gap-y-1.5 py-2.5 sm:flex-nowrap ${hasDivider ? 'border-b border-gray-100' : ''}`}
  >
    <div className="min-w-0 flex-1 basis-1/2">
      <div className="text-sm font-medium text-student-ink">{title}</div>
      {detail && <div className="mt-0.5 text-[13px] text-student-muted">{detail}</div>}
    </div>

    {children && <div className="flex shrink-0 items-center gap-2.5">{children}</div>}
  </div>
)

export default PanelRow
