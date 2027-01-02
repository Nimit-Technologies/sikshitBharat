import MobileSidebar from './mobileSidebar'
import DesktopSidebar from './desktopSidebar'

// Fixed sidebar on large screens, top bar + drawer below that.
// Props: menu, title, subtitle (see SidebarContent).
const Sidebar = (props) => {
  return (
    <>
      <div className="hidden h-full lg:block">
        <DesktopSidebar {...props} />
      </div>
      <div className="lg:hidden">
        <MobileSidebar {...props} />
      </div>
    </>
  )
}

export default Sidebar
