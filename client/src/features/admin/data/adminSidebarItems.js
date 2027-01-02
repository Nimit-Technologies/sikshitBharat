// Sidebar menu for the admin dashboard.
// A group's `section` is a heading, not a link. `collapsible: true` lets the
// heading open and close its items.
export const adminSidebarItems = [
  {
    section: 'Dashboard',
    items: [{ label: 'Overview', path: '/admin-dashboard', exact: true }],
  },
  {
    section: 'Students',
    collapsible: true,
    items: [
      { label: 'Student list', path: '/admin-dashboard/students' },
      { label: 'Change requests', path: '/admin-dashboard/change-requests' },
      { label: 'Progress review', path: '/admin-dashboard/progress-review' },
      { label: 'Dropouts', path: '/admin-dashboard/dropouts' },
      { label: 'Sponsors', path: '/admin-dashboard/sponsors' },
    ],
  },
]
