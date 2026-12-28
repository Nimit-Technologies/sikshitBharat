import { useState } from 'react'

import { FormInput, FormSelect, FormRadioGroup, FormButton, FormCard } from '../common'

const PersonalDetailsForm = ({ data, onSubmit, onSaveDraft }) => {
  const [formData, setFormData] = useState({
    firstName: data.fields.firstName.value,
    lastName: data.fields.lastName.value,
    middleName: data.fields.middleName.value,
    gender: data.fields.gender.value,
    dateOfBirth: data.fields.dateOfBirth.value,
    studentType: data.fields.studentType.value,
    casteCategory: data.fields.casteCategory.value,
    familyIncome: data.fields.familyIncome.value,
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
        <div className="space-y-6">
          <p className="text-sm leading-relaxed text-[#697386]">{data.description}</p>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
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

            <FormInput
              name="middleName"
              label={data.fields.middleName.label}
              placeholder={data.fields.middleName.placeholder}
              value={formData.middleName}
              onChange={handleChange}
            />

            <FormRadioGroup
              name="gender"
              label={data.fields.gender.label}
              options={formatOptions(data.fields.gender.options)}
              value={formData.gender}
              onChange={handleChange}
              direction="row"
              className="flex-col sm:flex-row"
              required
            />

            <FormInput
              name="dateOfBirth"
              type="text"
              label={data.fields.dateOfBirth.label}
              placeholder={data.fields.dateOfBirth.placeholder}
              value={formData.dateOfBirth}
              onChange={handleChange}
              required
            />

            <FormSelect
              name="studentType"
              label={data.fields.studentType.label}
              options={formatOptions(data.fields.studentType.options)}
              value={formData.studentType}
              onChange={handleChange}
              required
            />

            <FormSelect
              name="casteCategory"
              label={data.fields.casteCategory.label}
              options={formatOptions(data.fields.casteCategory.options)}
              value={formData.casteCategory}
              onChange={handleChange}
            />

            <FormSelect
              name="familyIncome"
              label={data.fields.familyIncome.label}
              options={formatOptions(data.fields.familyIncome.options)}
              value={formData.familyIncome}
              onChange={handleChange}
              required
            />
          </div>

          <div className="rounded-lg border border-[#D9E4FA] bg-[#F1F5FF] px-4 py-3">
            <p className="text-sm leading-relaxed text-[#24458F]">{data.eligibilityMessage}</p>
          </div>
        </div>
      </FormCard>

      <div className="mt-5 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
        <FormButton
          type="button"
          variant="outline"
          onClick={() => onSaveDraft?.(formData)}
          className="w-full sm:w-auto"
        >
          {data.buttons.saveDraft}
        </FormButton>

        <FormButton type="submit" className="w-full sm:w-auto">
          {data.buttons.continue}
        </FormButton>
      </div>
    </form>
  )
}

export default PersonalDetailsForm
