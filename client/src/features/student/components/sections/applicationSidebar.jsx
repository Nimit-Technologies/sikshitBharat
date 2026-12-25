import { Link } from 'react-router-dom'

const ApplicationSidebar = ({ data, onLogout }) => {
  return (
    <aside className="hidden min-h-screen w-full flex-col border-r border-[#E2E5EB] bg-white lg:flex">
      <div className="px-6 py-6">
        <h2 className="text-xl font-bold text-[#3159B8]">{data.brand}</h2>
      </div>

      <nav className="flex-1 space-y-1 px-4">
        {data.items.map((item) => (
          <Link
            key={item.id}
            to={item.path}
            className={`block rounded-xl px-3 py-2.5 text-sm transition ${
              item.active
                ? 'bg-[#EDF1FC] font-semibold text-[#24458F]'
                : 'text-[#697386] hover:bg-[#F5F6FA] hover:text-[#24458F]'
            }`}
          >
            {item.label}
          </Link>
        ))}
      </nav>

      <div className="px-4 py-6">
        <button
          type="button"
          onClick={onLogout}
          className="w-full rounded-lg px-3 py-2 text-left text-sm text-[#59616D] transition hover:bg-[#F5F6FA] hover:text-[#24458F]"
        >
          {data.logoutLabel}
        </button>
      </div>
    </aside>
  )
}

export default ApplicationSidebar
