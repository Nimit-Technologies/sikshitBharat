import { useState } from 'react'
import { Lock } from 'lucide-react'

import { FormInput, FormButton, FormField, FormCard } from '../common'

const ContactDetailsForm = ({ data, onSubmit, onBack }) => {
  const [formData, setFormData] = useState({
    mobile: data.fields.mobile.value,
    alternateMobile: data.fields.alternateMobile.value,
    email: data.fields.email.value,
  })

  const [emailStatus, setEmailStatus] = useState(data.emailVerification.status)

  const handleChange = (event) => {
    const { name, value } = event.target

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    onSubmit?.(formData)
  }

  const handleVerification = () => {
    setEmailStatus(data.emailVerification.status)
  }

  return (
    <form onSubmit={handleSubmit} className="w-full">
      <FormCard title={data.title}>
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-sm text-[#697386]">
            <Lock size={14} />
            <span>{data.privacyNote}</span>
          </div>

          <FormField label={data.fields.mobile.label}>
            <div className="relative">
              <input
                type="tel"
                name="mobile"
                value={formData.mobile}
                readOnly={data.fields.mobile.readOnly}
                onChange={handleChange}
                className="w-full rounded-lg border border-[#D9DDE5] bg-white px-4 py-3 pr-28 text-sm text-[#20242D] outline-none focus:border-[#24458F]"
              />

              <span className="absolute right-4 top-1/2 -translate-y-1/2 text-sm text-[#697386]">
                · {data.fields.mobile.status}
              </span>
            </div>
          </FormField>

          <FormInput
            name="alternateMobile"
            type="tel"
            label={data.fields.alternateMobile.label}
            placeholder={data.fields.alternateMobile.placeholder}
            value={formData.alternateMobile}
            onChange={handleChange}
          />

          <div>
            <FormInput
              name="email"
              type="email"
              label={data.fields.email.label}
              placeholder={data.fields.email.placeholder}
              value={formData.email}
              onChange={handleChange}
            />

            <div className="mt-3 flex items-center justify-between gap-3 px-2">
              <span className="text-xs font-semibold text-[#9A4B2F]">{emailStatus}</span>

              <button
                type="button"
                onClick={handleVerification}
                className="text-xs text-[#697386] underline underline-offset-2 hover:text-[#24458F]"
              >
                {data.emailVerification.action}
              </button>
            </div>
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

export default ContactDetailsForm
