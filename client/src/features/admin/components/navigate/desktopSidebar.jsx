import SidebarContent from './SidebarContent'

const DesktopSidebar = (props) => {
  return (
    <aside className="h-full w-64 shrink-0 border-r border-sidebar-border bg-sidebar text-sidebar-foreground">
      <SidebarContent {...props} />
    </aside>
  )
}

export default DesktopSidebar
