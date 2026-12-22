const StudentLayout = ({ sidebar, header, children, className = '' }) => {
  return (
    <div className="min-h-screen w-full bg-[#F4F5F8]">
      <div className="flex min-h-screen w-full">
        {/* Desktop Sidebar */}
        {sidebar && <aside className="hidden w-[36%] shrink-0 lg:block">{sidebar}</aside>}

        {/* Main Content */}
        <main className={`flex min-h-screen min-w-0 flex-1 flex-col ${className}`}>
          {/* Mobile / Desktop Header */}
          {header}

          <div className="mx-auto flex w-full max-w-[1000px] flex-1 flex-col px-4 py-6 sm:px-6 sm:py-8 lg:px-10 lg:py-10">
            {children}
          </div>
        </main>
      </div>
    </div>
  )
}

export default StudentLayout
