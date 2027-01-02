import { useState } from 'react'
import { Dialog } from 'radix-ui'
import { Menu, X } from 'lucide-react'
import { Button } from '@/shared/components/ui/button'
import SidebarContent from './SidebarContent'

// Top bar with a menu button; the full sidebar slides in as a drawer.
const MobileSidebar = (props) => {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <header className="flex h-14 items-center gap-3 border-b border-sidebar-border bg-sidebar px-4 text-sidebar-foreground">
        <Dialog.Trigger asChild>
          <Button variant="ghost" size="icon" aria-label="Open menu">
            <Menu />
          </Button>
        </Dialog.Trigger>
        {props.title && <span className="font-semibold">{props.title}</span>}
      </header>

      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-black/40" />
        <Dialog.Content
          aria-describedby={undefined}
          className="fixed inset-y-0 left-0 z-50 w-72 max-w-[85%] border-r border-sidebar-border bg-sidebar text-sidebar-foreground shadow-lg outline-none"
        >
          <Dialog.Title className="sr-only">Menu</Dialog.Title>
          <SidebarContent {...props} onNavigate={close} />
          <Dialog.Close asChild>
            <Button variant="ghost" size="icon" aria-label="Close menu" className="absolute top-3 right-3">
              <X />
            </Button>
          </Dialog.Close>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  )
}

export default MobileSidebar
