import { useId } from 'react'

// Pick one option, or several with `multiple` (value is then an array).
const PillGroup = ({ label, options, value, onChange, hint, multiple = false }) => {
  const labelId = useId()

  const isSelected = (option) => (multiple ? value.includes(option) : value === option)

  const handleSelect = (option) => {
    if (!multiple) onChange(option)
    else onChange(isSelected(option) ? value.filter((item) => item !== option) : [...value, option])
  }

  return (
    <div role="group" aria-labelledby={labelId} className="flex flex-col gap-2">
      <div id={labelId} className="text-[13px] font-semibold text-student-label">
        {label}
      </div>

      <div className="flex flex-wrap gap-2">
        {options.map((option) => (
          <button
            key={option}
            type="button"
            aria-pressed={isSelected(option)}
            onClick={() => handleSelect(option)}
            className={`min-h-11 cursor-pointer rounded-full border px-4 py-2 text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-student-blue desktop:min-h-0 ${
              isSelected(option)
                ? 'border-student-blue bg-student-tint-soft font-semibold text-student-navy'
                : 'border-student-border bg-white text-student-label hover:border-student-blue'
            }`}
          >
            {option}
          </button>
        ))}
      </div>

      {hint && <p className="text-[13px] text-student-muted">{hint}</p>}
    </div>
  )
}

export default PillGroup
