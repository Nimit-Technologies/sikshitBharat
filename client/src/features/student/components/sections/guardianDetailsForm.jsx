import { useState } from 'react'

import { FormInput, FormSelect, FormButton, FormCard } from '../common'

const GuardianDetailsForm = ({ data, onSubmit, onBack }) => {
  const [formData, setFormData] = useState({
    firstName: data.fields.firstName.value,
    lastName: data.fields.lastName.value,
    relationship: data.fields.relationship.value,
    mobile: data.fields.mobile.value,
    email: data.fields.email.value,
    occupation: data.fields.occupation.value,
    aadhaarLastFour: data.fields.aadhaarLastFour.value,
  })

  const handleChange = (event) => {
    const { name, value } = event.target

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }))
  }

  const formatOptions = (options) =>
    options.map((option) => ({
      label: option,
      value: option,
    }))

  const handleSubmit = (event) => {
    event.preventDefault()
    onSubmit?.(formData)
  }

  return (
    <form onSubmit={handleSubmit} className="w-full">
      <FormCard title={data.title}>
        <div className="space-y-4">
          <p className="text-sm leading-relaxed text-[#697386]">{data.description}</p>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <FormInput
              name="firstName"
              label={data.fields.firstName.label}
              placeholder={data.fields.firstName.placeholder}
              value={formData.firstName}
              onChange={handleChange}
              required
            />

            <FormInput
              name="lastName"
              label={data.fields.lastName.label}
              placeholder={data.fields.lastName.placeholder}
              value={formData.lastName}
              onChange={handleChange}
              required
            />
          </div>

          <FormSelect
            name="relationship"
            label={data.fields.relationship.label}
            placeholder={data.fields.relationship.placeholder}
            options={formatOptions(data.fields.relationship.options)}
            value={formData.relationship}
            onChange={handleChange}
            required
          />

          <FormInput
            name="mobile"
            type="tel"
            label={data.fields.mobile.label}
            placeholder={data.fields.mobile.placeholder}
            value={formData.mobile}
            onChange={handleChange}
            required
          />

          <FormInput
            name="email"
            type="email"
            label={data.fields.email.label}
            placeholder={data.fields.email.placeholder}
            value={formData.email}
            onChange={handleChange}
          />

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <FormInput
              name="occupation"
              label={data.fields.occupation.label}
              placeholder={data.fields.occupation.placeholder}
              value={formData.occupation}
              onChange={handleChange}
            />

            <FormInput
              name="aadhaarLastFour"
              label={data.fields.aadhaarLastFour.label}
              placeholder={data.fields.aadhaarLastFour.placeholder}
              value={formData.aadhaarLastFour}
              onChange={handleChange}
              maxLength={4}
              inputMode="numeric"
            />
          </div>
        </div>
      </FormCard>

      <div className="mt-5 flex flex-col-reverse items-center gap-3 sm:flex-row sm:justify-end">
        <FormButton
          type="button"
          variant="outline"
          onClick={onBack}
          className="w-full border-0 text-[#24458F] sm:w-auto"
        >
          {data.buttons.back}
        </FormButton>

        <FormButton type="submit" className="w-full sm:w-auto">
          {data.buttons.continue}
        </FormButton>
      </div>
    </form>
  )
}

export default GuardianDetailsForm
