import { useState } from 'react'
import { Upload, FileText, X } from 'lucide-react'

import { FormInput, FormButton, FormCard } from '../common'

const RequestInstituteForm = ({ data, onSubmit, onBack }) => {
  const [formData, setFormData] = useState({
    instituteName: data.fields.instituteName.value,
    city: data.fields.city.value,
    courseName: data.fields.courseName.value,
  })

  const [file, setFile] = useState(null)

  const handleChange = (event) => {
    const { name, value } = event.target

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }))
  }

  const handleFileChange = (event) => {
    const selectedFile = event.target.files?.[0]

    if (selectedFile) {
      setFile(selectedFile)
    }
  }

  const removeFile = () => {
    setFile(null)
  }

  const handleSubmit = () => {
    onSubmit?.({
      ...formData,
      file,
    })
  }

  return (
    <div className="w-full pb-28 sm:pb-0">
      <FormCard title={data.title}>
        <div className="space-y-3">
          <p className="text-sm leading-relaxed text-[#697386]">{data.description}</p>

          <FormInput
            name="instituteName"
            label={data.fields.instituteName.label}
            placeholder={data.fields.instituteName.placeholder}
            value={formData.instituteName}
            onChange={handleChange}
          />

          <FormInput
            name="city"
            label={data.fields.city.label}
            placeholder={data.fields.city.placeholder}
            value={formData.city}
            onChange={handleChange}
          />

          <FormInput
            name="courseName"
            label={data.fields.courseName.label}
            placeholder={data.fields.courseName.placeholder}
            value={formData.courseName}
            onChange={handleChange}
          />

          {/* File upload */}
          <label className="flex min-h-[86px] cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed border-[#D9DDE5] bg-white px-4 py-4 text-center transition hover:border-[#24458F]">
            {file ? (
              <div className="flex items-center gap-2">
                <FileText size={20} className="text-[#24458F]" />
                <span className="max-w-[220px] truncate text-sm text-[#20242D]">{file.name}</span>
                <button
                  type="button"
                  onClick={(event) => {
                    event.preventDefault()
                    removeFile()
                  }}
                  className="text-[#697386]"
                  aria-label="Remove file"
                >
                  <X size={17} />
                </button>
              </div>
            ) : (
              <>
                <Upload size={21} className="mb-2 text-[#24458F]" />
                <span className="text-sm font-semibold text-[#20242D]">{data.upload.title}</span>
                <span className="mt-1 text-xs text-[#697386]">{data.upload.description}</span>
              </>
            )}

            <input type="file" accept={data.upload.accept} className="hidden" onChange={handleFileChange} />
          </label>

          {/* Information notice */}
          <div className="rounded-lg bg-[#EFF6FF] px-3 py-3 text-sm text-[#38517F]">{data.notice}</div>
        </div>
      </FormCard>

      {/* Actions */}
      <div className="fixed bottom-0 left-0 z-20 flex w-full flex-col gap-2 border-t border-[#E1E4E9] bg-white px-4 py-3 sm:static sm:mt-5 sm:flex-row sm:justify-end sm:border-0 sm:bg-transparent sm:px-0 sm:py-0">
        <FormButton
          type="button"
          variant="outline"
          onClick={onBack}
          className="order-2 w-full border-0 text-[#24458F] sm:order-1 sm:w-auto"
        >
          {data.buttons.back}
        </FormButton>

        <FormButton type="button" onClick={handleSubmit} className="order-1 w-full sm:order-2 sm:w-auto">
          {data.buttons.submit}
        </FormButton>
      </div>
    </div>
  )
}

export default RequestInstituteForm
