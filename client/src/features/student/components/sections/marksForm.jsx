import { useState } from 'react'

import { FormInput, FormButton, FormCard } from '../common'

const MarksForm = ({ data, onSubmit, onBack }) => {
  const [formData, setFormData] = useState({
    class10RollNumber: data.class10.fields.rollNumber.value,
    class10Percentage: data.class10.fields.percentage.value,
    class10PassedIn: data.class10.fields.passedIn.value,
    class12Percentage: data.class12.fields.percentage.value,
    class12PassedIn: data.class12.fields.passedIn.value,
  })

  const [showCgpa, setShowCgpa] = useState(false)
  const [cgpa, setCgpa] = useState('')
  const [cgpaScale, setCgpaScale] = useState('10')

  const handleChange = (event) => {
    const { name, value } = event.target

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }))
  }

  const handleCgpaConvert = () => {
    const converted = (Number(cgpa) / Number(cgpaScale)) * 100

    if (cgpa !== '' && converted <= 100) {
      setFormData((previous) => ({
        ...previous,
        class10Percentage: converted.toFixed(2),
      }))
      setShowCgpa(false)
    }
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    onSubmit?.(formData)
  }

  return (
    <form onSubmit={handleSubmit} className="w-full pb-28 sm:pb-0">
      <FormCard title={data.title}>
        <div className="space-y-3">
          <p className="text-sm text-[#697386]">{data.description}</p>

          {/* Class 10 */}
          <div className="rounded-xl border border-[#E1E4E9] bg-white p-3">
            <h3 className="mb-3 text-sm font-semibold text-[#20242D]">{data.class10.title}</h3>

            <FormInput
              name="class10RollNumber"
              label={data.class10.fields.rollNumber.label}
              placeholder={data.class10.fields.rollNumber.placeholder}
              value={formData.class10RollNumber}
              onChange={handleChange}
              required
            />

            <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <FormInput
                name="class10Percentage"
                type="number"
                label={data.class10.fields.percentage.label}
                placeholder={data.class10.fields.percentage.placeholder}
                value={formData.class10Percentage}
                onChange={handleChange}
                min="0"
                max="100"
                step="0.01"
                required
              />

              <FormInput
                name="class10PassedIn"
                label={data.class10.fields.passedIn.label}
                placeholder={data.class10.fields.passedIn.placeholder}
                value={formData.class10PassedIn}
                onChange={handleChange}
                required
              />
            </div>

            <button
              type="button"
              onClick={() => setShowCgpa((previous) => !previous)}
              className="mt-2 text-sm text-[#697386] underline underline-offset-2"
            >
              {data.class10.cgpaText}
            </button>

            {showCgpa && (
              <div className="mt-3 rounded-lg bg-[#F5F6FA] p-3">
                <div className="grid grid-cols-2 gap-3">
                  <FormInput
                    label="CGPA"
                    type="number"
                    value={cgpa}
                    onChange={(event) => setCgpa(event.target.value)}
                    placeholder="Enter CGPA"
                    min="0"
                  />

                  <FormInput
                    label="CGPA scale"
                    type="number"
                    value={cgpaScale}
                    onChange={(event) => setCgpaScale(event.target.value)}
                    min="1"
                  />
                </div>

                <button
                  type="button"
                  onClick={handleCgpaConvert}
                  className="mt-3 text-sm font-semibold text-[#24458F]"
                >
                  Convert to percentage
                </button>
              </div>
            )}
          </div>

          {/* Class 12 */}
          <div className="rounded-xl border border-[#E1E4E9] bg-white p-3">
            <div className="mb-3 flex items-center justify-between gap-2">
              <h3 className="text-sm font-semibold text-[#20242D]">{data.class12.title}</h3>

              <span className="rounded-full bg-[#F3F4F6] px-3 py-1 text-xs font-medium text-[#555B65]">
                {data.class12.badge}
              </span>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <FormInput
                name="class12Percentage"
                type="number"
                label={data.class12.fields.percentage.label}
                placeholder={data.class12.fields.percentage.placeholder}
                value={formData.class12Percentage}
                onChange={handleChange}
                min="0"
                max="100"
                step="0.01"
              />

              <FormInput
                name="class12PassedIn"
                label={data.class12.fields.passedIn.label}
                placeholder={data.class12.fields.passedIn.placeholder}
                value={formData.class12PassedIn}
                onChange={handleChange}
              />
            </div>
          </div>

          {/* Eligibility message */}
          <div className="rounded-lg bg-[#E9FBF3] px-3 py-3 text-sm text-[#176B4D]">
            {data.eligibilityMessage}
          </div>
        </div>
      </FormCard>

      {/* Action buttons */}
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

export default MarksForm
