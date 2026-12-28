import { cn } from '@/shared/lib/utils'
import { FormField } from '@/shared/components/form'
import { getControlProps } from '@/shared/components/form/controlProps'

const FormTextarea = ({ id, name, label, hint, error, rows = 3, className, ...props }) => {
  const control = getControlProps({
    id,
    name,
    hint,
    error,
    className: cn('resize-y leading-normal', className),
  })

  return (
    <FormField label={label} htmlFor={control.id} hint={hint} error={error}>
      <textarea rows={rows} {...control} {...props} />
    </FormField>
  )
}

export default FormTextarea
