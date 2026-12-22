import { GraduationCap } from 'lucide-react'

const StudentSidebar = ({ data = {}, className = '' }) => {
  return (
    <div
      className={`flex min-h-full flex-col bg-[#24458F] px-8 py-10 text-white sm:px-10 lg:px-14 lg:py-16 ${className}`}
    >
      {/* Brand */}
      <div className="mb-10 flex items-center gap-2">
        <GraduationCap size={26} strokeWidth={2.2} />

        <span className="text-xl font-bold tracking-tight">{data.brand || 'Sikshit Bharat'}</span>
      </div>

      {/* Main Content */}
      <div className="max-w-[390px]">
        <h1 className="text-3xl font-bold leading-[1.2] tracking-tight sm:text-4xl">{data.title}</h1>

        {data.description && (
          <p className="mt-6 text-base leading-relaxed text-white/85">{data.description}</p>
        )}

        {/* Steps */}
        {data.steps?.length > 0 && (
          <div className="mt-6 space-y-3">
            {data.steps.map((step, index) => (
              <div
                key={step.id || index}
                className="flex items-start gap-2 text-sm leading-relaxed text-white/90 sm:text-base"
              >
                <span className="shrink-0">{index + 1}.</span>

                <span>{step.label}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default StudentSidebar
