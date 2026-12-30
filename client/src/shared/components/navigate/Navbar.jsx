import { useLocation } from 'react-router-dom'
import { findActiveMenuItem } from './findActiveMenuItem'

// Top bar of a dashboard page.
// Left: the current sidebar section and page title, read from `menu` and the URL.
// Right: avatar + `userLabel` (e.g. "Admin", or the signed-in student's name).
const Navbar = ({ menu = [], userLabel }) => {
  const { pathname } = useLocation()
  const active = findActiveMenuItem(menu, pathname)
  const initial = userLabel?.trim().charAt(0).toUpperCase()

  return (
    <header className="flex items-start justify-between gap-4 px-4 pt-5 pb-4 sm:px-6 lg:px-8 lg:pt-6">
      <div className="min-w-0">
        {active?.section && <p className="text-sm text-muted-foreground">{active.section}</p>}
        <h1 className="truncate text-2xl font-semibold sm:text-3xl">{active?.item.label ?? ''}</h1>
      </div>

      {userLabel && (
        <div className="flex shrink-0 items-center gap-3 pt-1">
          <div
            aria-hidden="true"
            className="flex size-9 items-center justify-center rounded-full bg-muted-foreground/30 text-sm font-medium text-foreground"
          >
            {initial}
          </div>
          <span className="hidden max-w-40 truncate text-sm font-medium sm:block">{userLabel}</span>
        </div>
      )}
    </header>
  )
}

export default Navbar
