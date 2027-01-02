import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { cn } from '@/shared/lib/utils'
import StatusChangePopup from './StatusChangePopup'

// Global status badge. Clicking it opens <StatusChangePopup> to pick a new status.
// Without `onChange` it is a plain, non-clickable badge.
//
//   <StatusChange
//     status={student.status}
//     options={STUDENT_STATUSES}
//     subtitle={studentName}
//     onChange={(status, remark) => saveStatus(student.id, status, remark)}
//   />
//
// Props:
//   status                 current status
//   options                statuses to choose from: ['Active', ...] or [{ value, label }]
//   onChange(status, remark)  called after Save; the popup then closes
//   getLabel(status)       optional, text to show for a status
//   title, subtitle        popup heading and the line under it
//   showRemark, remarkRequired   passed to the popup
//   className              extra classes for the badge
const pill =
  'inline-flex items-center gap-1 rounded-full border border-foreground/60 bg-background px-2.5 py-0.5 text-xs font-medium whitespace-nowrap'

const StatusChange = ({
  status,
  options = [],
  onChange,
  getLabel = (s) => s,
  title = 'Change status',
  subtitle,
  showRemark,
  remarkRequired,
  className,
}) => {
  const [open, setOpen] = useState(false)

  if (!status) return null
  if (!onChange) return <span className={cn(pill, className)}>{getLabel(status)}</span>

  const handleSave = (next, remark) => {
    onChange(next, remark)
    setOpen(false)
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-haspopup="dialog"
        title="Change status"
        className={cn(
          pill,
          'cursor-pointer transition-colors outline-none hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50',
          className,
        )}
      >
        {getLabel(status)}
        <ChevronDown className="size-3" aria-hidden="true" />
      </button>

      <StatusChangePopup
        open={open}
        onOpenChange={setOpen}
        title={title}
        subtitle={subtitle}
        currentStatus={status}
        options={options}
        getLabel={getLabel}
        showRemark={showRemark}
        remarkRequired={remarkRequired}
        onSave={handleSave}
      />
    </>
  )
}

export default StatusChange
