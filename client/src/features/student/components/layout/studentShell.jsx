import { Link } from 'react-router-dom'

const itemStyles = (isActive, isDisabled) => {
  if (isActive) return 'bg-student-tint font-semibold text-student-navy'
  return isDisabled ? 'text-gray-500' : 'text-gray-800 hover:bg-student-readonly'
}

// Side navigation, top bar and content column for signed-in students.
// Navigation items: { label, path, isActive, isDisabled, status }. On small screens they scroll sideways.
const StudentShell = ({ navLabel, brandPath, caption, items, title, meta, studentName, children }) => (
  <div className="student-screen flex min-h-screen flex-col bg-student-bg font-student text-student-ink lg:flex-row">
    <nav
      aria-label={navLabel}
      className="flex shrink-0 flex-col gap-1 border-b border-student-line bg-white px-3.5 py-3 lg:w-[260px] lg:border-b-0 lg:border-r lg:py-[22px]"
    >
      <Link
        to={brandPath}
        className={`px-3 pb-1.5 font-student-display text-lg font-bold text-student-navy ${caption ? '' : 'lg:pb-4'}`}
      >
        Sikshit Bharat
      </Link>

      {caption && <p className="px-3 pb-2.5 text-xs text-student-muted">{caption}</p>}

      <ul className="flex gap-1 overflow-x-auto lg:flex-col lg:overflow-visible">
        {items.map(({ label, path, isActive, isDisabled, status }) => {
          const content = (
            <>
              <span>{label}</span>
              {status && (
                <span
                  className={`text-xs ${status === 'Done' ? 'font-semibold text-student-success' : 'text-gray-500'}`}
                >
                  {status}
                </span>
              )}
            </>
          )
          const className = `flex items-center justify-between gap-2 whitespace-nowrap rounded-lg px-3 py-[9px] text-sm ${itemStyles(isActive, isDisabled)}`

          return (
            <li key={label}>
              {isDisabled ? (
                <span aria-disabled="true" className={className}>
                  {content}
                </span>
              ) : (
                <Link to={path} aria-current={isActive ? 'page' : undefined} className={className}>
                  {content}
                </Link>
              )}
            </li>
          )
        })}
      </ul>

      <Link
        to="/student"
        className="hidden px-3 py-[9px] text-sm text-student-muted hover:text-student-ink lg:mt-auto lg:block"
      >
        Log out
      </Link>
    </nav>

    <div className="flex min-w-0 flex-1 flex-col">
      <header className="flex min-h-[61px] shrink-0 items-center justify-between gap-4 border-b border-student-line bg-white px-4 py-2 sm:px-8">
        <div className="text-base font-semibold">{title}</div>

        <div className="flex shrink-0 items-center gap-4 text-[13px] text-student-muted">
          {meta}
          <span className="font-semibold text-student-ink">{studentName}</span>

          <Link to="/student" className="hover:text-student-ink lg:hidden">
            Log out
          </Link>
        </div>
      </header>

      <main className="px-4 pb-12 pt-6 sm:px-8 lg:px-10 lg:pt-8">
        <div className="max-w-[760px]">{children}</div>
      </main>
    </div>
  </div>
)

export default StudentShell
