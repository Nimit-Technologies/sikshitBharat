import { useState } from 'react'
import { ChevronDown } from 'lucide-react'

import { FormInput, FormSelect, FormRadioGroup, FormButton, FormCard } from '../common'

const SchoolDetailsForm = ({ data, onSubmit, onBack }) => {
  const [showMoreDetails, setShowMoreDetails] = useState(false)

  const [formData, setFormData] = useState({
    schoolName: data.fields.schoolName.value,
    city: data.fields.city.value,
    district: data.fields.district.value,
    board: data.fields.board.value,
    medium: data.fields.medium.value,
    schoolType: data.fields.schoolType.value,
    affiliationNumber: data.moreDetails.fields.affiliationNumber.value,
    rollNumber: data.moreDetails.fields.rollNumber.value,
    teacherName: data.moreDetails.fields.teacherName.value,
    teacherPhone: data.moreDetails.fields.teacherPhone.value,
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
    <form onSubmit={handleSubmit} className="w-full pb-28 sm:pb-0">
      <FormCard title={data.title}>
        <div className="space-y-4">
          <p className="text-sm text-[#697386]">{data.description}</p>

          <FormInput
            name="schoolName"
            label={data.fields.schoolName.label}
            placeholder={data.fields.schoolName.placeholder}
            value={formData.schoolName}
            onChange={handleChange}
            required
          />

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <FormInput
              name="city"
              label={data.fields.city.label}
              placeholder={data.fields.city.placeholder}
              value={formData.city}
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

            <FormSelect
              name="board"
              label={data.fields.board.label}
              placeholder={data.fields.board.placeholder}
              options={formatOptions(data.fields.board.options)}
              value={formData.board}
              onChange={handleChange}
              required
            />

            <FormSelect
              name="medium"
              label={data.fields.medium.label}
              placeholder={data.fields.medium.placeholder}
              options={formatOptions(data.fields.medium.options)}
              value={formData.medium}
              onChange={handleChange}
              required
            />
          </div>

          <FormRadioGroup
            name="schoolType"
            label={data.fields.schoolType.label}
            value={formData.schoolType}
            onChange={handleChange}
            options={formatOptions(data.fields.schoolType.options)}
            direction="row"
            className="gap-2"
            required
          />

          <div className="overflow-hidden rounded-xl border border-[#E1E4E9]">
            <button
              type="button"
              onClick={() => setShowMoreDetails((previous) => !previous)}
              aria-expanded={showMoreDetails}
              className="flex w-full items-start justify-between gap-3 px-3 py-3 text-left"
            >
              <div>
                <p className="text-sm font-semibold text-[#20242D]">{data.moreDetails.title}</p>

                <p className="mt-1 text-sm leading-relaxed text-[#697386]">{data.moreDetails.description}</p>
              </div>

              <span className="flex shrink-0 items-center gap-1 text-xs text-[#697386]">
                {data.moreDetails.status}
                <ChevronDown
                  size={15}
                  className={`transition-transform ${showMoreDetails ? 'rotate-180' : ''}`}
                />
              </span>
            </button>

            {showMoreDetails && (
              <div className="grid grid-cols-1 gap-4 border-t border-[#E1E4E9] p-3 sm:grid-cols-2">
                <FormInput
                  name="affiliationNumber"
                  label={data.moreDetails.fields.affiliationNumber.label}
                  placeholder={data.moreDetails.fields.affiliationNumber.placeholder}
                  value={formData.affiliationNumber}
                  onChange={handleChange}
                />

                <FormInput
                  name="rollNumber"
                  label={data.moreDetails.fields.rollNumber.label}
                  placeholder={data.moreDetails.fields.rollNumber.placeholder}
                  value={formData.rollNumber}
                  onChange={handleChange}
                />

                <FormInput
                  name="teacherName"
                  label={data.moreDetails.fields.teacherName.label}
                  placeholder={data.moreDetails.fields.teacherName.placeholder}
                  value={formData.teacherName}
                  onChange={handleChange}
                />

                <FormInput
                  name="teacherPhone"
                  type="tel"
                  label={data.moreDetails.fields.teacherPhone.label}
                  placeholder={data.moreDetails.fields.teacherPhone.placeholder}
                  value={formData.teacherPhone}
                  onChange={handleChange}
                />
              </div>
            )}
          </div>
        </div>
      </FormCard>

      <div className="fixed bottom-0 left-0 z-20 flex w-full flex-col-reverse gap-2 border-t border-[#E1E4E9] bg-white px-4 py-3 sm:static sm:mt-5 sm:flex-row sm:justify-end sm:border-0 sm:bg-transparent sm:px-0 sm:py-0">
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

export default SchoolDetailsForm
