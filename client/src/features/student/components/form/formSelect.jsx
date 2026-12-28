import { FormField } from '@/shared/components/form'
import { getControlProps } from '@/shared/components/form/controlProps'

// Options are plain labels or { value, label } objects.
const FormSelect = ({ id, name, label, hint, error, options, placeholder, ...props }) => {
  const control = getControlProps({ id, name, hint, error, className: 'read-only:bg-white' })

  return (
    <FormField label={label} htmlFor={control.id} hint={hint} error={error}>
      {/* `read-only:` also matches selects, so the white background is set again here. */}
      <select {...control} {...props}>
        {placeholder && <option value="">{placeholder}</option>}

        {options.map((option) => {
          const { value, label: text } =
            typeof option === 'string' ? { value: option, label: option } : option

          return (
            <option key={value} value={value}>
              {text}
            </option>
          )
        })}
      </select>
    </FormField>
  )
}

export default FormSelect
