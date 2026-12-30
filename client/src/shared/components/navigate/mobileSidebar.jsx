import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { Button } from '@/shared/components/ui/button'
import SidebarContent from './SidebarContent'

// Top bar with a menu button; the full sidebar slides in as a drawer.
const MobileSidebar = (props) => {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)

  return (
    <>
      <header className="flex h-14 items-center gap-3 border-b border-sidebar-border bg-sidebar px-4 text-sidebar-foreground">
        <Button variant="ghost" size="icon" aria-label="Open menu" onClick={() => setOpen(true)}>
          <Menu />
        </Button>
        {props.title && <span className="font-semibold">{props.title}</span>}
      </header>

      {open && (
        <div className="fixed inset-0 z-50" role="dialog" aria-modal="true">
          <div className="absolute inset-0 bg-black/40" onClick={close} />
          <aside className="relative h-full w-72 max-w-[85%] border-r border-sidebar-border bg-sidebar text-sidebar-foreground shadow-lg">
            <Button
              variant="ghost"
              size="icon"
              aria-label="Close menu"
              onClick={close}
              className="absolute top-3 right-3"
            >
              <X />
            </Button>
            <SidebarContent {...props} onNavigate={close} />
          </aside>
        </div>
      )}
    </>
  )
}

export default MobileSidebar
