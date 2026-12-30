import { useState } from 'react'

// Controlled-form state. `handleChange` works for any named input or checkbox;
// `setValue` is for controls that are not native inputs, such as PillGroup.
export default function useFormValues(initialValues) {
  const [values, setValues] = useState(initialValues)

  // Like React's own setters, takes a value or a function of the previous one.
  const setValue = (name, value) =>
    setValues((previous) => ({
      ...previous,
      [name]: typeof value === 'function' ? value(previous[name]) : value,
    }))

  const handleChange = ({ target }) =>
    setValue(target.name, target.type === 'checkbox' ? target.checked : target.value)

  // Props for a named input, and for a control that passes its value straight to onChange.
  const field = (name) => ({ name, value: values[name], onChange: handleChange })
  const choiceField = (name) => ({ value: values[name], onChange: (value) => setValue(name, value) })

  return { values, handleChange, setValue, field, choiceField }
}
