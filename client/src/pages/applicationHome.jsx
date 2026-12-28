import ApplicationHome from '@/features/student/components/sections/applicationHome'
import applicationHomeData from '@/features/student/data/applicationHomeData'

const ApplicationHomePage = () => {
  const { header, sidebar, page } = applicationHomeData

  const getStatusColor = (status) => {
    if (status === 'done') return 'text-[#28664F]'
    if (status === 'waiting') return 'text-[#24458F]'
    return 'text-[#85888E]'
  }

  const handleSaveAndExit = () => {
    console.log('Save and exit clicked')
  }

  const handleContinue = () => {
    console.log('Continue to Consent clicked')
  }

  return (
    <div className="min-h-screen w-full bg-[#F5F6FA] text-[#20242D]">
      {/* Desktop Sidebar */}
      <aside className="fixed left-0 top-0 hidden h-screen w-[276px] overflow-y-auto border-r border-[#E5E7EB] bg-white px-4 py-6 lg:block">
        <h2 className="px-2 text-xl font-bold text-[#2855A6]">{sidebar.brand}</h2>

        <p className="mb-4 mt-6 px-2 text-sm text-[#737780]">
          {sidebar.applicationLabel} {sidebar.academicYear}
        </p>

        <nav className="space-y-1">
          {page.steps.map((step) => (
            <div
              key={step.id}
              className={`flex items-center justify-between gap-2 rounded-xl px-2.5 py-2.5 text-sm ${
                step.status === 'waiting'
                  ? 'bg-[#EEF2FF] font-semibold text-[#24458F]'
                  : step.status === 'done'
                    ? 'text-[#28664F]'
                    : 'text-[#85888E]'
              }`}
            >
              <span className="min-w-0">
                {step.id} · {step.name}
              </span>

              <span className={`shrink-0 text-xs ${getStatusColor(step.status)}`}>
                {step.status === 'waiting' ? 'Waiting' : step.statusLabel}
              </span>
            </div>
          ))}
        </nav>
      </aside>

      {/* Main Content */}
      <div className="min-h-screen lg:ml-[276px]">
        {/* Header */}
        <header className="sticky top-0 z-20 flex h-[60px] items-center justify-between gap-3 border-b border-[#E5E7EB] bg-white px-5 sm:px-8">
          <h1 className="text-base font-semibold sm:text-lg">{header.title}</h1>

          <div className="flex items-center gap-3 text-sm text-[#62666D]">
            <span>{header.academicYear}</span>
            <span className="hidden sm:inline">{header.studentName}</span>
          </div>
        </header>

        {/* Mobile Sidebar */}
        <div className="border-b border-[#E5E7EB] bg-white px-4 py-5 lg:hidden">
          <h2 className="text-lg font-bold text-[#2855A6]">{sidebar.brand}</h2>

          <p className="mb-4 mt-2 text-sm text-[#737780]">
            {sidebar.applicationLabel} {sidebar.academicYear}
          </p>

          <nav className="flex gap-2 overflow-x-auto pb-2">
            {page.steps.map((step) => (
              <div
                key={step.id}
                className={`min-w-[125px] rounded-lg border px-3 py-2 text-xs ${
                  step.status === 'waiting'
                    ? 'border-[#C9D5F5] bg-[#EEF2FF] text-[#24458F]'
                    : step.status === 'done'
                      ? 'border-[#D5E9DF] bg-[#F0F8F3] text-[#28664F]'
                      : 'border-[#E5E7EB] bg-[#F8F9FA] text-[#85888E]'
                }`}
              >
                <p className="font-semibold">
                  {step.id} · {step.name}
                </p>

                <p className="mt-1">{step.status === 'waiting' ? 'Waiting' : step.statusLabel}</p>
              </div>
            ))}
          </nav>
        </div>

        {/* Dashboard Section */}
        <main className="mx-auto w-full max-w-[1120px] px-4 py-6 pb-28 sm:px-8 sm:py-8 sm:pb-8 lg:px-10">
          <ApplicationHome data={page} onSaveAndExit={handleSaveAndExit} onContinue={handleContinue} />
        </main>
      </div>
    </div>
  )
}

export default ApplicationHomePage
