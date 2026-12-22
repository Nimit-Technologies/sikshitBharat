import FormField from './formField'

const FormCheckbox = ({
  id,
  name,
  label,
  checked = false,
  onChange,
  required = false,
  disabled = false,
  error,
  hint,
  className = '',
}) => {
  return (
    <FormField error={error} hint={hint}>
      <label
        htmlFor={id || name}
        className={`flex items-start gap-3 text-sm text-[#20242D] ${
          disabled ? 'cursor-not-allowed opacity-50' : 'cursor-pointer'
        } ${className}`}
      >
        <input
          id={id || name}
          name={name}
          type="checkbox"
          checked={checked}
          onChange={onChange}
          required={required}
          disabled={disabled}
          className="mt-0.5 h-4 w-4 shrink-0 rounded accent-[#24458F]"
        />

        <span>{label}</span>
      </label>
    </FormField>
  )
}

export default FormCheckbox
