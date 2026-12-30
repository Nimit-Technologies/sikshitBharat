import { Outlet } from 'react-router-dom'
import Sidebar from '@/shared/components/navigate/Sidebar'
import Navbar from '@/shared/components/navigate/Navbar'
import { adminSidebarItems } from '../data/adminSidebarItems'

const AdminLayout = () => {
  return (
    <div className="flex h-screen flex-col overflow-hidden bg-muted lg:flex-row">
      <Sidebar menu={adminSidebarItems} title="Sikshit Bharat" subtitle="Admin dashboard" />
      <main className="flex-1 overflow-y-auto">
        <Navbar menu={adminSidebarItems} userLabel="Admin" />
        <Outlet />
      </main>
    </div>
  )
}

export default AdminLayout
