import { LoaderCircle } from 'lucide-react'

const FormButton = ({
  children,
  type = 'button',
  variant = 'primary',
  disabled = false,
  loading = false,
  onClick,
  className = '',
}) => {
  const baseStyles =
    'inline-flex items-center justify-center gap-2 rounded-lg px-6 py-3 text-sm font-semibold transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#24458F]/30 disabled:cursor-not-allowed disabled:opacity-50'

  const variants = {
    primary: 'bg-[#24458F] text-white hover:bg-[#1D3976]',
    secondary: 'border border-[#D9DDE5] bg-white text-[#20242D] hover:bg-gray-50',
    outline: 'border border-[#24458F] bg-white text-[#24458F] hover:bg-[#24458F]/5',
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      className={`${baseStyles} ${variants[variant]} ${className}`}
    >
      {loading && <LoaderCircle size={17} className="animate-spin" />}
      {children}
    </button>
  )
}

export default FormButton
