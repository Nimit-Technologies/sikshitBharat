import { cn } from '@/shared/lib/utils'

// Small pill showing a student's status, e.g. "Under verification".
const StudentStatusBadge = ({ status, className }) => {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-md border border-foreground/60 bg-background px-3 py-3 text-xs font-medium whitespace-nowrap',
        className,
      )}
    >
      {status}
    </span>
  )
}

export default StudentStatusBadge
