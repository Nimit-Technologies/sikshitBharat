import { useState } from 'react'

import { FormInput, FormSelect, FormButton, FormCard } from '../common'

const AddressDetailsForm = ({ data, onSubmit, onBack }) => {
  const [formData, setFormData] = useState({
    addressLine1: data.fields.addressLine1.value,
    addressLine2: data.fields.addressLine2.value,
    landmark: data.fields.landmark.value,
    city: data.fields.city.value,
    pinCode: data.fields.pinCode.value,
    state: data.fields.state.value,
    district: data.fields.district.value,
    country: data.fields.country.value,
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
          <p className="text-sm text-[#697386]">{data.description}</p>

          <FormInput
            name="addressLine1"
            label={data.fields.addressLine1.label}
            placeholder={data.fields.addressLine1.placeholder}
            value={formData.addressLine1}
            onChange={handleChange}
            required
          />

          <FormInput
            name="addressLine2"
            label={data.fields.addressLine2.label}
            placeholder={data.fields.addressLine2.placeholder}
            value={formData.addressLine2}
            onChange={handleChange}
          />

          <FormInput
            name="landmark"
            label={data.fields.landmark.label}
            placeholder={data.fields.landmark.placeholder}
            value={formData.landmark}
            onChange={handleChange}
          />

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <FormInput
              name="city"
              label={data.fields.city.label}
              placeholder={data.fields.city.placeholder}
              value={formData.city}
              onChange={handleChange}
              required
            />

            <FormInput
              name="pinCode"
              label={data.fields.pinCode.label}
              placeholder={data.fields.pinCode.placeholder}
              value={formData.pinCode}
              onChange={handleChange}
              maxLength={6}
              inputMode="numeric"
              required
            />

            <FormSelect
              name="state"
              label={data.fields.state.label}
              placeholder={data.fields.state.placeholder}
              options={formatOptions(data.fields.state.options)}
              value={formData.state}
              onChange={handleChange}
              required
            />

            <FormSelect
              name="district"
              label={data.fields.district.label}
              placeholder={data.fields.district.placeholder}
              options={formatOptions(data.fields.district.options)}
              value={formData.district}
              onChange={handleChange}
              required
            />
          </div>

          <FormInput
            name="country"
            label={data.fields.country.label}
            placeholder={data.fields.country.placeholder}
            value={formData.country}
            onChange={handleChange}
            required
          />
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

export default AddressDetailsForm
