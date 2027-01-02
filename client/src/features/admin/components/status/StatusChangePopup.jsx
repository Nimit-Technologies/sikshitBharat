import { useId, useState } from 'react'
import { Dialog } from 'radix-ui'
import { ChevronDown, X } from 'lucide-react'
import { Button } from '@/shared/components/ui/button'
import { cn } from '@/shared/lib/utils'

// Global popup to change a status. Controlled: the parent opens and closes it.
// Usually opened through <StatusChange> (a clickable status badge), but can be used on its own.
//
// Props:
//   open, onOpenChange(open)   open state
//   title                      heading, default "Change status"
//   subtitle                   optional line under the heading, e.g. the student's name
//   currentStatus              status shown as "Current status"
//   options                    statuses to choose from: ['Active', ...] or [{ value, label }]
//   getLabel(status)           optional, text to show for a status (e.g. 'Waiting' → 'Waiting for approval')
//   showRemark                 show the remark box (default true)
//   remarkRequired             Save needs a remark (default false)
//   onSave(status, remark)     called by Save with the chosen status and the trimmed remark
const StatusChangePopup = ({ open, onOpenChange, title = 'Change status', subtitle, ...formProps }) => {
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-black/40" />
        <Dialog.Content
          aria-describedby={undefined}
          className="fixed top-1/2 left-1/2 z-50 w-[calc(100%-2rem)] max-w-md -translate-x-1/2 -translate-y-1/2 rounded-xl border border-border bg-background p-5 shadow-lg outline-none"
        >
          <div className="mb-4 flex items-start justify-between gap-3">
            <div className="min-w-0">
              <Dialog.Title className="font-semibold">{title}</Dialog.Title>
              {subtitle && <p className="truncate text-sm text-muted-foreground">{subtitle}</p>}
            </div>
            <Dialog.Close asChild>
              <Button variant="ghost" size="icon-sm" aria-label="Close">
                <X />
              </Button>
            </Dialog.Close>
          </div>

          {/* Mounted only while open, so it starts fresh every time the popup opens. */}
          <StatusChangeForm {...formProps} />
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  )
}

const toOption = (o) => (typeof o === 'object' ? o : { value: String(o), label: String(o) })

const fieldLabel = 'mb-1.5 block text-[11px] font-medium tracking-wide text-muted-foreground uppercase'
const inputClass =
  'w-full rounded-md border border-border bg-background text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50'

const StatusChangeForm = ({
  currentStatus,
  options = [],
  getLabel = (s) => s,
  showRemark = true,
  remarkRequired = false,
  onSave,
}) => {
  const statusId = useId()
  const remarkId = useId()
  const [status, setStatus] = useState(currentStatus ?? '')
  const [remark, setRemark] = useState('')

  const trimmed = remark.trim()
  const unchanged = !status || status === currentStatus
  const missingRemark = showRemark && remarkRequired && !trimmed

  const handleSubmit = (e) => {
    e.preventDefault()
    if (unchanged || missingRemark) return
    onSave?.(status, trimmed)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {currentStatus && (
        <p className="text-sm">
          <span className="text-muted-foreground">Current status: </span>
          <span className="font-medium">{getLabel(currentStatus)}</span>
        </p>
      )}

      <div>
        <label htmlFor={statusId} className={fieldLabel}>
          New status
        </label>
        <div className="relative">
          <select
            id={statusId}
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className={cn(inputClass, 'h-10 appearance-none pr-8 pl-3')}
          >
            {!currentStatus && <option value="">Select a status</option>}
            {options.map(toOption).map((o) => (
              <option key={o.value} value={o.value}>
                {o.label === o.value ? getLabel(o.value) : o.label}
              </option>
            ))}
          </select>
          <ChevronDown className="pointer-events-none absolute top-1/2 right-2.5 size-4 -translate-y-1/2" />
        </div>
      </div>

      {showRemark && (
        <div>
          <label htmlFor={remarkId} className={fieldLabel}>
            Remark {remarkRequired ? '(required)' : '(optional)'}
          </label>
          <textarea
            id={remarkId}
            rows={3}
            value={remark}
            onChange={(e) => setRemark(e.target.value)}
            className={cn(inputClass, 'resize-none px-3 py-2')}
          />
        </div>
      )}

      <div className="flex justify-end gap-2">
        <Dialog.Close asChild>
          <Button type="button" variant="outline" size="lg">
            Cancel
          </Button>
        </Dialog.Close>
        <Button type="submit" size="lg" disabled={unchanged || missingRemark}>
          Save
        </Button>
      </div>
    </form>
  )
}

export default StatusChangePopup
