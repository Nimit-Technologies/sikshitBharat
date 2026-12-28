import { ChevronDown } from 'lucide-react'
import FormField from './formField'

const FormSelect = ({
  id,
  name,
  label,
  value,
  onChange,
  options = [],
  placeholder = 'Select an option',
  required = false,
  disabled = false,
  error,
  hint,
  className = '',
}) => {
  return (
    <FormField label={label} htmlFor={id || name} required={required} error={error} hint={hint}>
      <div className="relative">
        <select
          id={id || name}
          name={name}
          value={value}
          onChange={onChange}
          required={required}
          disabled={disabled}
          className={`w-full appearance-none rounded-lg border border-[#D9DDE5] bg-white px-4 py-3 pr-10 text-sm text-[#20242D] outline-none transition focus:border-[#24458F] focus:ring-2 focus:ring-[#24458F]/10 disabled:cursor-not-allowed disabled:bg-gray-100 ${className}`}
        >
          <option value="" disabled>
            {placeholder}
          </option>

          {options.map((option) => (
            <option key={option.value} value={option.value} disabled={option.disabled}>
              {option.label}
            </option>
          ))}
        </select>

        <ChevronDown
          size={18}
          className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[#697386]"
        />
      </div>
    </FormField>
  )
}

export default FormSelect
