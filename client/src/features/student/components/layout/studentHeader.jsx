import { GraduationCap } from 'lucide-react'

const StudentHeader = ({
  brand = 'Sikshit Bharat',
  title = 'Welcome',
  loginLabel = 'Log in',
  onLogin,
  showLogin = true,
  className = '',
}) => {
  return (
    <header
      className={`flex min-h-[66px] w-full items-center justify-between border-b border-[#E8E9ED] bg-white px-5 sm:px-8 lg:px-11 ${className}`}
    >
      {/* Mobile Brand */}
      <div className="flex items-center gap-2 lg:hidden">
        <GraduationCap size={22} className="text-[#24458F]" />

        <span className="text-base font-bold text-[#20242D]">{brand}</span>
      </div>

      {/* Desktop Welcome */}
      <h2 className="hidden text-lg font-semibold text-[#20242D] lg:block">{title}</h2>

      {/* Mobile Login */}
      {showLogin && (
        <button
          type="button"
          onClick={onLogin}
          className="text-xs font-medium text-[#555B66] transition hover:text-[#24458F] sm:text-sm"
        >
          {loginLabel}
        </button>
      )}
    </header>
  )
}

export default StudentHeader
