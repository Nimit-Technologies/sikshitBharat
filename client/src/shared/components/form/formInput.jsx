import FormField from './formField'
import { getControlProps } from './controlProps'

const FormInput = ({ id, name, label, hint, error, className, ...props }) => {
  const control = getControlProps({ id, name, hint, error, className })

  return (
    <FormField label={label} htmlFor={control.id} hint={hint} error={error}>
      <input {...control} {...props} />
    </FormField>
  )
}

export default FormInput
