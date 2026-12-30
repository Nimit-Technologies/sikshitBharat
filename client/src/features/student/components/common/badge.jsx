const tones = {
  neutral: 'bg-gray-100 text-gray-700',
  info: 'bg-blue-100 text-student-navy',
  success: 'bg-emerald-100 text-emerald-800',
  warning: 'bg-orange-100 text-orange-800',
  danger: 'bg-red-100 text-red-800',
}

const Badge = ({ tone = 'neutral', children }) => (
  <span
    className={`inline-flex items-center whitespace-nowrap rounded-full px-2 py-0.5 text-xs font-semibold ${tones[tone]}`}
  >
    {children}
  </span>
)

export default Badge
