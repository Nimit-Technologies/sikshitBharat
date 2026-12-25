import { useState } from 'react'
import { CheckCircle2, UploadCloud, FileText } from 'lucide-react'
import FormCard from '../common/formCard'
import FormButton from '../common/formButton'

const DocumentsForm = ({ data, onSubmit, onBack, onFetch }) => {
  const [documents, setDocuments] = useState(data.documents)

  const missingCount = documents.filter((document) => document.status === 'Missing').length

  const handleFileChange = (id, file) => {
    if (!file) return

    setDocuments((previous) =>
      previous.map((document) =>
        document.id === id
          ? {
              ...document,
              file,
              status: 'Uploaded',
              reason: '',
            }
          : document,
      ),
    )
  }

  const handleSubmit = () => {
    onSubmit?.(documents)
  }

  const statusStyles = {
    Uploaded: 'bg-[#E8F8F0] text-[#23845B]',
    Missing: 'bg-[#F1F2F4] text-[#59616D]',
    Optional: 'bg-[#F1F2F4] text-[#59616D]',
    Rejected: 'bg-[#FFF0F0] text-[#A53D3D]',
  }

  return (
    <>
      <div className="mx-auto w-full max-w-[774px]">
        <FormCard title={data.title}>
          <div className="space-y-3">
            <p className="text-sm text-[#697386]">{data.description}</p>

            <div className="space-y-2">
              {documents.map((document) => (
                <div
                  key={document.id}
                  className={`rounded-xl border bg-white p-3 ${
                    document.status === 'Rejected' ? 'border-[#E7B5B5]' : 'border-[#E2E5EB]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <label className="min-w-0 flex-1 cursor-pointer">
                      <span className="block text-sm font-semibold text-[#20242D]">{document.name}</span>

                      {document.file && (
                        <span className="mt-1 block truncate text-xs text-[#697386]">
                          {document.file.name}
                        </span>
                      )}

                      <input
                        type="file"
                        accept=".pdf,.jpg,.jpeg,.png"
                        className="hidden"
                        onChange={(event) => handleFileChange(document.id, event.target.files?.[0])}
                      />
                    </label>

                    <span
                      className={`shrink-0 rounded-full px-3 py-1 text-xs font-semibold ${
                        statusStyles[document.status]
                      }`}
                    >
                      {document.status}
                    </span>
                  </div>

                  {document.reason && document.status === 'Rejected' && (
                    <p className="mt-2 text-xs leading-5 text-[#697386]">{document.reason}</p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </FormCard>
      </div>

      {/* Desktop Actions */}
      <div className="mx-auto mt-4 hidden w-full max-w-[774px] items-center justify-end gap-5 sm:flex">
        <FormButton variant="secondary" onClick={handleSubmit}>
          {data.buttons.continue} ({missingCount} {data.buttons.missing})
        </FormButton>

        <FormButton onClick={onFetch}>{data.buttons.fetch}</FormButton>
      </div>

      {/* Mobile Fixed Actions */}
      <div className="fixed bottom-0 left-0 right-0 z-30 flex flex-col gap-2 border-t border-[#E2E5EB] bg-white px-4 py-3 sm:hidden">
        <FormButton onClick={onFetch} className="w-full">
          <UploadCloud size={16} className="mr-2" />
          {data.buttons.fetch}
        </FormButton>

        <FormButton variant="secondary" onClick={handleSubmit} className="w-full">
          {data.buttons.continue} ({missingCount} {data.buttons.missing})
        </FormButton>

        {onBack && (
          <button type="button" onClick={onBack} className="py-1 text-xs font-semibold text-[#24458F]">
            {data.buttons.back}
          </button>
        )}
      </div>
    </>
  )
}

export default DocumentsForm
