import { useRef, useState } from 'react'

import { FormButton, FormCard } from '../common'

const ConsentForm = ({ data, onVerify, onFinishLater, onResendOtp, onDownloadForm, onUpload }) => {
  const [otp, setOtp] = useState(data.otp.initialValues)
  const [uploadedFile, setUploadedFile] = useState(null)
  const [uploadStatus, setUploadStatus] = useState(data.signedForm.status)

  const fileInputRef = useRef(null)

  const handleOtpChange = (index, value) => {
    if (!/^\d*$/.test(value)) return

    const updatedOtp = [...otp]
    updatedOtp[index] = value.slice(-1)
    setOtp(updatedOtp)
  }

  const handleFileChange = (event) => {
    const file = event.target.files?.[0]

    if (!file) return

    const maxSize = data.signedForm.maxSize * 1024 * 1024

    if (file.size > maxSize) {
      event.target.value = ''
      return
    }

    setUploadedFile(file)
    setUploadStatus(file.name)
    onUpload?.(file)
  }

  const handleVerify = () => {
    onVerify?.(otp.join(''))
  }

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault()
        handleVerify()
      }}
      className="w-full pb-28 sm:pb-0"
    >
      <FormCard title={data.title}>
        <div className="space-y-4">
          <div className="rounded-xl border border-[#E1E4E9] bg-white p-3">
            <h3 className="text-sm font-semibold text-[#20242D]">{data.information.title}</h3>

            <p className="mt-1 text-sm leading-relaxed text-[#697386]">{data.information.description}</p>
          </div>

          <div>
            <label className="mb-2 block text-sm text-[#20242D]">{data.otp.label}</label>

            <div className="grid grid-cols-6 gap-2">
              {otp.map((digit, index) => (
                <input
                  key={index}
                  type="text"
                  inputMode="numeric"
                  maxLength={1}
                  value={digit}
                  onChange={(event) => handleOtpChange(index, event.target.value)}
                  className="h-11 min-w-0 rounded-xl border border-[#D9DDE5] bg-white text-center text-base font-medium text-[#20242D] outline-none focus:border-[#24458F] focus:ring-2 focus:ring-[#24458F]/10"
                  aria-label={`OTP digit ${index + 1}`}
                />
              ))}
            </div>

            <div className="mt-3 flex items-center justify-between gap-3">
              <span className="rounded-md bg-[#FFF7ED] px-2 py-1 text-xs font-semibold text-[#9A4B2F]">
                {data.otp.status}
              </span>

              <button
                type="button"
                onClick={onResendOtp}
                className="text-sm text-[#697386] underline underline-offset-2"
              >
                {data.otp.resendText}
              </button>
            </div>
          </div>

          <div className="rounded-xl border border-[#E1E4E9] bg-white p-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-sm font-semibold text-[#20242D]">{data.signedForm.title}</h3>

              <span className="rounded-full bg-[#F3F4F6] px-3 py-1 text-xs font-medium text-[#555B65]">
                {uploadedFile ? uploadedFile.name : uploadStatus}
              </span>
            </div>

            <p className="mt-2 text-sm text-[#697386]">{data.signedForm.description}</p>

            <input
              ref={fileInputRef}
              type="file"
              accept={data.signedForm.acceptedFormats}
              onChange={handleFileChange}
              className="hidden"
            />

            <div className="mt-3 grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={onDownloadForm}
                className="rounded-xl border border-[#D9DDE5] bg-white px-2 py-3 text-sm font-semibold text-[#24458F] transition hover:bg-[#F5F7FC]"
              >
                {data.signedForm.downloadButton}
              </button>

              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="rounded-xl border border-[#D9DDE5] bg-white px-2 py-3 text-sm font-semibold text-[#24458F] transition hover:bg-[#F5F7FC]"
              >
                {data.signedForm.uploadButton}
              </button>
            </div>
          </div>
        </div>
      </FormCard>

      <div className="fixed bottom-0 left-0 z-20 flex w-full flex-col-reverse gap-2 border-t border-[#E1E4E9] bg-white px-4 py-3 sm:static sm:mt-5 sm:flex-row sm:justify-end sm:border-0 sm:bg-transparent sm:px-0 sm:py-0">
        <FormButton
          type="button"
          variant="outline"
          onClick={onFinishLater}
          className="w-full border-0 text-[#24458F] sm:w-auto"
        >
          {data.buttons.finishLater}
        </FormButton>

        <FormButton type="submit" className="w-full sm:w-auto">
          {data.buttons.verify}
        </FormButton>
      </div>
    </form>
  )
}

export default ConsentForm
