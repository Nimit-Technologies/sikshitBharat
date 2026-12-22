import FormField from './formField'

const FormInput = ({
  id,
  name,
  label,
  type = 'text',
  placeholder = '',
  value,
  onChange,
  required = false,
  disabled = false,
  error,
  hint,
  className = '',
  ...props
}) => {
  return (
    <FormField label={label} htmlFor={id || name} required={required} error={error} hint={hint}>
      <input
        id={id || name}
        name={name}
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        required={required}
        disabled={disabled}
        className={`w-full rounded-lg border border-[#D9DDE5] bg-white px-4 py-3 text-sm text-[#20242D] outline-none transition placeholder:text-[#9298A3] focus:border-[#24458F] focus:ring-2 focus:ring-[#24458F]/10 disabled:cursor-not-allowed disabled:bg-gray-100 ${className}`}
        {...props}
      />
    </FormField>
  )
}

export default FormInput
