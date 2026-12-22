import FormField from './formField'

const FormRadioGroup = ({
  name,
  label,
  value,
  onChange,
  options = [],
  required = false,
  disabled = false,
  error,
  hint,
  direction = 'row',
  className = '',
}) => {
  return (
    <FormField label={label} htmlFor={name} required={required} error={error} hint={hint}>
      <div className={`flex ${direction === 'column' ? 'flex-col' : 'flex-wrap'} gap-3 ${className}`}>
        {options.map((option) => (
          <label
            key={option.value}
            className={`flex cursor-pointer items-center gap-2 rounded-lg border border-[#D9DDE5] px-4 py-3 text-sm transition ${
              value === option.value
                ? 'border-[#24458F] bg-[#24458F]/5 text-[#24458F]'
                : 'bg-white text-[#20242D] hover:border-[#24458F]/50'
            } ${disabled ? 'cursor-not-allowed opacity-50' : ''}`}
          >
            <input
              type="radio"
              name={name}
              value={option.value}
              checked={value === option.value}
              onChange={onChange}
              disabled={disabled || option.disabled}
              required={required}
              className="h-4 w-4 accent-[#24458F]"
            />

            <span>{option.label}</span>
          </label>
        ))}
      </div>
    </FormField>
  )
}

export default FormRadioGroup
