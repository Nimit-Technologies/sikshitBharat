import { Outlet, useLocation } from 'react-router-dom'
import Sidebar from '@/features/admin/components/navigate/Sidebar'
import Navbar from '@/features/admin/components/navigate/Navbar'
import { adminSidebarItems } from '../data/adminSidebarItems'

const AdminLayout = () => {
  const { pathname } = useLocation()

  return (
    <div className="flex h-screen flex-col overflow-hidden bg-muted lg:flex-row">
      <Sidebar menu={adminSidebarItems} title="Sikshit Bharat" subtitle="Admin dashboard" />
      {/* This element scrolls, not the window: the key makes each page start at the top. */}
      <main key={pathname} className="flex-1 overflow-y-auto">
        <Navbar menu={adminSidebarItems} userLabel="Admin" />
        <Outlet />
      </main>
    </div>
  )
}

export default AdminLayout
