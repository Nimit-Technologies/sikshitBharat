import { useState } from 'react'
import { ErrorNotice, SmallText } from '@/shared/components/common'
import { Badge } from '@/features/student/components/common'
import { UploadControl } from '@/features/student/components/form'
import { FormInput } from '@/shared/components/form'
import { useSaveDocumentDetailsMutation, useUploadDocumentMutation } from '@/features/student/api'
import { documentLabels } from '@/features/student/data/documents'

export const UploadStatus = ({ isUploaded, isOptional }) => {
  if (isUploaded) return <Badge tone="success">Uploaded</Badge>
  return isOptional ? <Badge>Optional</Badge> : <Badge tone="warning">Missing</Badge>
}

export const DocumentRow = ({ title, details, status, action }) => (
  <div className="grid grid-cols-1 gap-2 border-b border-gray-100 py-3 sm:grid-cols-[1.3fr_1.4fr_auto] sm:items-end sm:gap-4">
    <div className="text-sm font-medium sm:pb-2.5">{title}</div>
    <div className="min-w-0">{details}</div>
    <div className="flex flex-wrap items-center gap-2.5 sm:pb-2.5">
      {status}
      {action}
    </div>
  </div>
)

// One document with its number. The number can be typed before or after the file is uploaded; it is
// saved with the file, or when the student leaves the field.
//   numberName: the API's name for the number
const DocumentUpload = ({
  type,
  document,
  isDisabled,
  isOptional,
  accept,
  detail,
  numberLabel,
  numberName = 'certificateNo',
  initialNumber = '',
  numberProps,
}) => {
  const [number, setNumber] = useState(initialNumber)
  const [savedNumber, setSavedNumber] = useState(initialNumber)
  const [uploadDocument] = useUploadDocumentMutation()
  const [saveDetails, saving] = useSaveDocumentDetailsMutation()

  const saveNumber = async () => {
    const value = number.trim()
    if (!value || value === savedNumber) return
    const { error } = await saveDetails({ type, [numberName]: value })
    if (!error) setSavedNumber(value)
  }

  const handleUpload = async (file) => {
    await uploadDocument({ type, file }).unwrap()
    await saveNumber()
  }

  return (
    <fieldset disabled={isDisabled} className="contents">
      <DocumentRow
        title={documentLabels[type]}
        details={
          numberLabel ? (
            <FormInput
              name={`${type}-number`}
              label={numberLabel}
              value={number}
              onChange={(event) => setNumber(event.target.value)}
              onBlur={() => document && saveNumber()}
              {...numberProps}
            />
          ) : (
            <SmallText>{detail}</SmallText>
          )
        }
        status={<UploadStatus isUploaded={Boolean(document)} isOptional={isOptional} />}
        action={
          <UploadControl
            layout="link"
            accept={accept}
            label={document ? 'Replace' : 'Upload'}
            onSelect={handleUpload}
          />
        }
      />
      <ErrorNotice error={saving.error} />
    </fieldset>
  )
}

export default DocumentUpload
