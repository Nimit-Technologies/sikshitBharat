import { cn } from '@/shared/lib/utils'

// Shared look for text inputs, selects and text areas. Below 16px, phones zoom in on focus.
const controlStyles = ({ error, className } = {}) =>
  cn(
    'w-full rounded-lg border border-student-border bg-white px-3 min-h-11 py-2.5 text-base desktop:min-h-0 desktop:text-[15px] text-student-ink outline-none placeholder:text-gray-500 focus:border-student-blue focus:ring-2 focus:ring-student-blue/20 read-only:bg-student-readonly',
    error && 'border-red-600',
    className,
  )

// Id, error and style props for the control inside a FormField.
export const getControlProps = ({ id, name, hint, error, className }) => ({
  id: id || name,
  name,
  'aria-invalid': Boolean(error),
  'aria-describedby': hint || error ? `${id || name}-note` : undefined,
  className: controlStyles({ error, className }),
})
