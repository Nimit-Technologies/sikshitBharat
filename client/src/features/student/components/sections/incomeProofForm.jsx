import { useState } from 'react'
import { UploadCloud, FileText, X } from 'lucide-react'
import FormCard from '../common/formCard'
import FormButton from '../common/formButton'

const IncomeProofForm = ({ data, onSubmit, onCancel }) => {
  const [proofType, setProofType] = useState(data.proofType.options[0].value)

  const [certificateNumber, setCertificateNumber] = useState(data.fields.certificateNumber.defaultValue)

  const [annualIncome, setAnnualIncome] = useState(data.fields.annualIncome.defaultValue)

  const [issueDate, setIssueDate] = useState(data.fields.issueDate.defaultValue)

  const [file, setFile] = useState(null)

  const handleSubmit = () => {
    onSubmit?.({
      proofType,
      certificateNumber,
      annualIncome,
      issueDate,
      file,
    })
  }

  const handleFileChange = (event) => {
    const selectedFile = event.target.files?.[0]

    if (!selectedFile) return

    if (selectedFile.size > 5 * 1024 * 1024) {
      event.target.value = ''
      return
    }

    setFile(selectedFile)
  }

  return (
    <>
      <div className="mx-auto w-full max-w-[774px]">
        <FormCard title={data.title}>
          <div className="space-y-3">
            <p className="text-sm text-[#697386]">{data.description}</p>

            {/* Upload Document */}
            <label className="flex min-h-[135px] cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed border-[#D9DDE5] bg-white px-4 py-5 text-center transition hover:border-[#24458F] hover:bg-[#F8F9FC]">
              <UploadCloud size={26} className="mb-3 text-[#24458F]" />

              <span className="text-sm font-semibold text-[#20242D]">
                {file ? file.name : data.upload.title}
              </span>

              <span className="mt-2 text-xs text-[#697386]">{data.upload.description}</span>

              <input type="file" accept={data.upload.accept} onChange={handleFileChange} className="hidden" />
            </label>

            {file && (
              <div className="flex items-center justify-between rounded-lg bg-[#F5F6FA] px-3 py-2">
                <div className="flex min-w-0 items-center gap-2">
                  <FileText size={17} className="shrink-0 text-[#24458F]" />
                  <span className="truncate text-xs text-[#20242D]">{file.name}</span>
                </div>

                <button
                  type="button"
                  onClick={() => setFile(null)}
                  className="text-[#697386] hover:text-red-500"
                  aria-label="Remove file"
                >
                  <X size={17} />
                </button>
              </div>
            )}

            {/* Proof Type */}
            <div>
              <label className="mb-2 block text-sm font-medium text-[#20242D]">{data.proofType.label}</label>

              <div className="flex flex-wrap gap-2">
                {data.proofType.options.map((option) => (
                  <button
                    key={option.value}
                    type="button"
                    onClick={() => setProofType(option.value)}
                    className={`rounded-full border px-3 py-2 text-xs font-medium transition ${
                      proofType === option.value
                        ? 'border-[#24458F] bg-[#EDF1FC] text-[#24458F]'
                        : 'border-[#D9DDE5] bg-white text-[#20242D] hover:border-[#24458F]'
                    }`}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Certificate Number */}
            <div>
              <label className="mb-2 block text-sm font-medium text-[#20242D]">
                {data.fields.certificateNumber.label}
              </label>

              <input
                type="text"
                value={certificateNumber}
                onChange={(event) => setCertificateNumber(event.target.value)}
                placeholder={data.fields.certificateNumber.placeholder}
                className="h-10 w-full rounded-lg border border-[#D9DDE5] bg-white px-3 text-sm text-[#20242D] outline-none focus:border-[#24458F]"
              />
            </div>

            {/* Annual Income and Issue Date */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm font-medium text-[#20242D]">
                  {data.fields.annualIncome.label}
                </label>

                <input
                  type="number"
                  min="0"
                  value={annualIncome}
                  onChange={(event) => setAnnualIncome(event.target.value)}
                  placeholder={data.fields.annualIncome.placeholder}
                  className="h-10 w-full rounded-lg border border-[#D9DDE5] bg-white px-3 text-sm text-[#20242D] outline-none focus:border-[#24458F]"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-[#20242D]">
                  {data.fields.issueDate.label}
                </label>

                <input
                  type="date"
                  value={issueDate}
                  onChange={(event) => setIssueDate(event.target.value)}
                  className="h-10 w-full rounded-lg border border-[#D9DDE5] bg-white px-3 text-sm text-[#20242D] outline-none focus:border-[#24458F]"
                />
              </div>
            </div>
          </div>
        </FormCard>
      </div>

      {/* Desktop Actions */}
      <div className="mx-auto mt-4 hidden w-full max-w-[774px] items-center justify-end gap-5 sm:flex">
        <FormButton variant="secondary" onClick={onCancel}>
          {data.buttons.cancel}
        </FormButton>

        <FormButton onClick={handleSubmit}>{data.buttons.save}</FormButton>
      </div>

      {/* Mobile Fixed Actions */}
      <div className="fixed bottom-0 left-0 right-0 z-30 flex flex-col gap-2 border-t border-[#E2E5EB] bg-white px-4 py-3 sm:hidden">
        <FormButton onClick={handleSubmit} className="w-full">
          {data.buttons.save}
        </FormButton>

        <FormButton variant="secondary" onClick={onCancel} className="w-full">
          {data.buttons.cancel}
        </FormButton>
      </div>
    </>
  )
}

export default IncomeProofForm
