import { useId } from 'react'
import { Search } from 'lucide-react'
import { cn } from '@/shared/lib/utils'

// Labelled search box. `children` go to the right of the input (e.g. an Export button).
const SearchInput = ({ value, onChange, label = 'Search', placeholder = 'Search', className, children }) => {
  const id = useId()

  return (
    <div className={className}>
      {label && (
        <label htmlFor={id} className="mb-1.5 block text-xs font-semibold tracking-wide uppercase">
          {label}
        </label>
      )}
      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
          <input
            id={id}
            type="search"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder={placeholder}
            aria-label={label ? undefined : placeholder}
            className={cn(
              'h-10 w-full rounded-md border border-border bg-background pr-3 pl-9 text-sm outline-none',
              'focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50',
            )}
          />
        </div>
        {children}
      </div>
    </div>
  )
}

export default SearchInput
