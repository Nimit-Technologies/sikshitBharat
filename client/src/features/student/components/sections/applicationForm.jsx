import { useState } from 'react'

import { FormCard, FormInput, FormSelect, FormRadioGroup, FormButton, EligibilityMessage } from '../common'

const ApplicationForm = ({ data, onStartApplication, onLogin }) => {
  const [formData, setFormData] = useState({
    studentClass: 'class12',
    targetExam: 'neet',
    familyIncome: '1-2-lakh',
    percentage: '78',
  })

  const handleChange = (event) => {
    const { name, value } = event.target

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }))
  }

  const percentage = Number(formData.percentage)

  const isEligible =
    formData.familyIncome !== 'above-3-lakh' &&
    formData.percentage !== '' &&
    Number.isFinite(percentage) &&
    percentage >= 60 &&
    percentage <= 100

  const showEligibility =
    formData.percentage !== '' && Number.isFinite(percentage) && percentage >= 0 && percentage <= 100

  return (
    <div className="w-full">
      <FormCard title={data.title} description={data.description} className="rounded-2xl">
        <div className="space-y-5">
          {/* Student Class */}
          <FormRadioGroup
            name="studentClass"
            label={data.classLabel}
            value={formData.studentClass}
            onChange={handleChange}
            options={data.classOptions}
          />

          {/* Target Exam */}
          <FormRadioGroup
            name="targetExam"
            label={data.examLabel}
            value={formData.targetExam}
            onChange={handleChange}
            options={data.examOptions}
          />

          {/* Income and Percentage */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <FormSelect
              name="familyIncome"
              label={data.incomeLabel}
              value={formData.familyIncome}
              onChange={handleChange}
              options={data.incomeOptions}
            />

            <FormInput
              name="percentage"
              label={data.percentageLabel}
              type="number"
              placeholder={data.percentagePlaceholder}
              value={formData.percentage}
              onChange={handleChange}
              min="0"
              max="100"
            />
          </div>

          {/* Eligibility Message */}
          {showEligibility && (
            <EligibilityMessage
              type={isEligible ? 'success' : 'warning'}
              title={isEligible ? 'You look eligible.' : 'Eligibility criteria not met.'}
              message={
                isEligible
                  ? data.eligibilityMessage
                  : 'Based on the details entered, you may not meet the current eligibility criteria.'
              }
            />
          )}

          {/* Documents Information */}
          <div className="rounded-xl border border-[#E5E7EB] bg-white p-4">
            <h3 className="text-sm font-semibold text-[#20242D]">{data.documentsTitle}</h3>

            <p className="mt-1.5 text-sm leading-6 text-[#697386]">{data.documentsDescription}</p>
          </div>
        </div>
      </FormCard>

      {/* Action Buttons */}
      <div className="mt-5 flex flex-col-reverse items-center justify-end gap-4 sm:flex-row">
        <button
          type="button"
          onClick={onLogin}
          className="text-sm font-semibold text-[#24458F] transition hover:underline"
        >
          {data.loginMessage}
        </button>

        <FormButton
          type="button"
          onClick={() => onStartApplication?.(formData)}
          disabled={!isEligible}
          className="w-full sm:w-auto sm:min-w-[215px]"
        >
          {data.submitLabel}
        </FormButton>
      </div>
    </div>
  )
}

export default ApplicationForm
