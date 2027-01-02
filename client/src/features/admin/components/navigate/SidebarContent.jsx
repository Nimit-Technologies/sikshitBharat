import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { ChevronDown } from 'lucide-react'
import { cn } from '@/shared/lib/utils'

// Brand header + grouped menu. Rendered by both DesktopSidebar and MobileSidebar.
//   menu: [{ section, collapsible?, items: [{ label, path, exact?, icon? }] }]
export default function SidebarContent({ menu = [], title, subtitle, onNavigate }) {
  return (
    <div className="flex h-full flex-col">
      {(title || subtitle) && (
        <div className="flex items-center gap-3 px-5 pt-5 pb-4">
          <div className="size-9 shrink-0 rounded-md border border-dashed border-sidebar-foreground/40" />
          <div className="min-w-0">
            {title && <p className="truncate text-base leading-tight font-semibold">{title}</p>}
            {subtitle && <p className="truncate text-sm text-muted-foreground">{subtitle}</p>}
          </div>
        </div>
      )}

      <nav className="flex-1 space-y-4 overflow-y-auto px-3 pb-4">
        {menu.map((group) => (
          <SidebarGroup key={group.section ?? group.items[0]?.path} group={group} onNavigate={onNavigate} />
        ))}
      </nav>
    </div>
  )
}

function SidebarGroup({ group, onNavigate }) {
  const [open, setOpen] = useState(true)
  const { section, collapsible, items = [] } = group
  const headingClass = 'px-2 text-xs font-semibold tracking-wider text-muted-foreground uppercase'

  return (
    <div>
      {section &&
        (collapsible ? (
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            className={cn(
              headingClass,
              'mb-1.5 flex w-full cursor-pointer items-center justify-between rounded-md py-1 hover:text-sidebar-foreground',
            )}
          >
            {section}
            <ChevronDown size={14} className={cn('transition-transform', !open && '-rotate-90')} />
          </button>
        ) : (
          <p className={cn(headingClass, 'mb-1.5 py-1')}>{section}</p>
        ))}

      {open && (
        <div className="space-y-0.5">
          {items.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={Boolean(item.exact)}
              onClick={onNavigate}
              className={({ isActive }) =>
                cn(
                  'flex items-center gap-2.5 rounded-md px-3 py-2 text-[15px] transition-colors',
                  isActive
                    ? 'bg-sidebar-primary font-medium text-sidebar-primary-foreground'
                    : 'text-sidebar-foreground hover:bg-sidebar-accent',
                )
              }
            >
              {item.icon && <item.icon size={18} className="shrink-0" />}
              <span>{item.label}</span>
            </NavLink>
          ))}
        </div>
      )}
    </div>
  )
}
