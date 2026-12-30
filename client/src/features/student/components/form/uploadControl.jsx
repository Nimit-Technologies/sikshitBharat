import { useState } from 'react'
import { getErrorMessage } from '@/shared/lib/apiError'
import { cn } from '@/shared/lib/utils'

const MAX_SIZE = 5 * 1024 * 1024

const layouts = {
  // Large dashed drop area
  box: 'flex-col gap-1 rounded-[10px] border border-dashed border-gray-400 bg-[#fafafa] p-[18px] text-center',
  // Bordered button
  button:
    'min-h-11 rounded-lg border border-blue-200 bg-white px-3.5 py-2.5 text-center text-sm font-semibold text-student-blue desktop:min-h-0',
  // Inline link
  link: 'min-h-11 text-[13px] font-semibold text-student-blue underline desktop:min-h-0',
}

// File picker for PDF, JPG and PNG files up to 5 MB. Calls onSelect with the chosen File. When that
// returns a promise (an upload), it shows the progress and the error.
const UploadControl = ({
  label,
  description = 'PDF, JPG or PNG · up to 5 MB',
  fileName,
  onSelect,
  layout = 'box',
  className,
  accept = '.pdf,.jpg,.jpeg,.png',
}) => {
  const [error, setError] = useState('')
  const [isUploading, setIsUploading] = useState(false)

  const handleChange = async (event) => {
    const file = event.target.files[0]
    event.target.value = ''
    if (!file) return

    const extension = `.${file.name.split('.').pop().toLowerCase()}`
    if (!accept.split(',').includes(extension)) setError('This file type is not accepted.')
    else if (file.size > MAX_SIZE) setError('The file is larger than 5 MB.')
    else {
      setError('')
      setIsUploading(true)
      try {
        await onSelect(file)
      } catch (err) {
        setError(getErrorMessage(err))
      } finally {
        setIsUploading(false)
      }
    }
  }

  return (
    <div className={layout === 'button' ? 'min-w-0 flex-1' : 'min-w-0'}>
      <label
        aria-busy={isUploading || undefined}
        className={cn(
          'flex cursor-pointer items-center justify-center focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-student-blue',
          layouts[layout],
          className,
        )}
      >
        <input
          type="file"
          accept={accept}
          disabled={isUploading}
          onChange={handleChange}
          className="sr-only"
        />

        {layout === 'box' ? (
          <>
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className="text-student-blue"
              aria-hidden="true"
            >
              <path d="M12 16V4M6 10l6-6 6 6M4 20h16" />
            </svg>
            <span className="text-sm font-semibold text-student-ink">
              {isUploading ? 'Uploading…' : label}
            </span>
            <span className="break-all text-[13px] text-student-muted">{fileName || description}</span>
          </>
        ) : isUploading ? (
          'Uploading…'
        ) : (
          label
        )}
      </label>

      {error && (
        <p role="alert" className="mt-1.5 text-[13px] text-red-700">
          {error}
        </p>
      )}
    </div>
  )
}

export default UploadControl
