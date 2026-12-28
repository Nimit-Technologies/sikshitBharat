const tones = {
  info: 'border-blue-200 bg-student-tint-soft text-student-navy',
  success: 'border-emerald-200 bg-emerald-50 text-emerald-800',
  warning: 'border-orange-200 bg-orange-50 text-orange-800',
  caution: 'border-amber-200 bg-amber-50 text-amber-800',
  danger: 'border-red-200 bg-red-50 text-red-800',
}

const Notice = ({ tone = 'info', children }) => (
  <div className={`rounded-lg border px-3.5 py-2.5 text-sm leading-normal ${tones[tone]}`}>{children}</div>
)

export default Notice
