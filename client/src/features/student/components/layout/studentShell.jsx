import { useState } from 'react'
import { UserButton } from '@clerk/react'
import { Menu, X } from 'lucide-react'
import { Link } from 'react-router-dom'
import useLogOut from '@/features/auth/hooks/useLogOut'

const itemStyles = (isActive, isDisabled) => {
  if (isActive) return 'bg-student-tint font-semibold text-student-navy'
  return isDisabled ? 'text-gray-500' : 'text-gray-800 hover:bg-student-readonly'
}

const websiteLink = { label: 'Back to website', path: '/' }
const rowStyles = 'flex min-h-11 items-center px-3 py-[9px] desktop:min-h-0'

// Side navigation, top bar and content column for signed-in students.
// Navigation items: { label, path, isActive, isDisabled, status }. Below `lg` they open from a menu button.
// `otherLinks` lead out of this shell; the website is always one, because its header is hidden here.
const StudentShell = ({
  navLabel,
  brandPath,
  caption,
  items,
  otherLinks = [],
  title,
  meta,
  studentName,
  children,
}) => {
  const logOut = useLogOut('/student')
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const links = [...otherLinks, websiteLink]

  const closeMenu = () => setIsMenuOpen(false)

  const handleKeyDown = (event) => {
    if (event.key === 'Escape') closeMenu()
  }

  return (
    <div className="student-screen flex min-h-screen flex-col bg-student-bg font-student text-student-ink lg:flex-row">
      <div
        onKeyDown={handleKeyDown}
        className="sticky top-0 z-20 flex shrink-0 flex-col border-b border-student-line bg-white lg:static lg:w-[260px] lg:border-b-0 lg:border-r lg:px-3.5 lg:py-[22px]"
      >
        <div className="flex h-14 items-center justify-between gap-3 pl-4 pr-1.5 sm:pl-8 sm:pr-5 lg:block lg:h-auto lg:px-0">
          <Link
            to={brandPath}
            onClick={closeMenu}
            className={`flex min-h-11 flex-col justify-center whitespace-nowrap lg:min-h-0 lg:px-3 ${caption ? 'lg:pb-2.5' : 'lg:pb-4'}`}
          >
            <span className="font-student-display text-lg font-bold text-student-navy lg:pb-1.5">
              Sikshit Bharat
            </span>
            {caption && <span className="text-xs text-student-muted">{caption}</span>}
          </Link>

          <button
            type="button"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-expanded={isMenuOpen}
            aria-controls="student-menu"
            className="flex h-11 cursor-pointer items-center gap-2 rounded-lg px-2.5 text-sm font-semibold text-student-navy lg:hidden"
          >
            {isMenuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
            {isMenuOpen ? 'Close' : 'Menu'}
          </button>
        </div>

        <nav
          id="student-menu"
          aria-label={navLabel}
          className={`absolute inset-x-0 top-full max-h-[calc(100dvh-57px)] flex-col gap-1 overflow-y-auto border-b border-student-line bg-white px-3.5 pb-4 pt-1 shadow-lg sm:px-5 lg:static lg:flex lg:max-h-none lg:flex-1 lg:overflow-visible lg:border-b-0 lg:p-0 lg:shadow-none ${isMenuOpen ? 'flex' : 'hidden'}`}
        >
          <ul className="flex flex-col gap-1">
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
              const className = `${rowStyles} justify-between gap-2 whitespace-nowrap rounded-lg text-sm ${itemStyles(isActive, isDisabled)}`

              return (
                <li key={label}>
                  {isDisabled ? (
                    <span aria-disabled="true" className={className}>
                      {content}
                    </span>
                  ) : (
                    <Link
                      to={path}
                      onClick={closeMenu}
                      aria-current={isActive ? 'page' : undefined}
                      className={className}
                    >
                      {content}
                    </Link>
                  )}
                </li>
              )
            })}
          </ul>

          <div className="mt-2 flex flex-col border-t border-student-line pt-2 text-sm text-student-muted lg:mt-auto lg:border-t-0 lg:pt-0">
            {links.map(({ label, path }) => (
              <Link
                key={path}
                to={path}
                onClick={closeMenu}
                className={`${rowStyles} hover:text-student-ink`}
              >
                {label}
              </Link>
            ))}
            <button
              type="button"
              onClick={logOut}
              className={`${rowStyles} cursor-pointer text-left hover:text-student-ink`}
            >
              Log out
            </button>
          </div>
        </nav>
      </div>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex min-h-[61px] shrink-0 items-center justify-between gap-4 border-b border-student-line bg-white px-4 py-2 sm:px-8">
          <div className="min-w-0 text-base font-semibold">{title}</div>

          <div className="flex shrink-0 items-center gap-3 text-[13px] text-student-muted sm:gap-4">
            {meta}
            <span className="hidden font-semibold text-student-ink sm:inline">{studentName}</span>
            <UserButton />
          </div>
        </header>

        <main className="px-3 pb-10 pt-4 min-[360px]:px-4 sm:px-8 sm:pb-12 sm:pt-6 lg:px-10 lg:pt-8">
          <div className="mx-auto max-w-[760px] lg:mx-0">{children}</div>
        </main>
      </div>
    </div>
  )
}

export default StudentShell
