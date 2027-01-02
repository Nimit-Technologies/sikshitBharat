import { useId } from 'react'
import { ChevronDown } from 'lucide-react'
import { cn } from '@/shared/lib/utils'

// Grid of dropdown filters, built from a config:
//   filters: [{
//     key: 'state',                      // name in `values`
//     label: 'State',
//     options: ['Bihar', ...] or [{ value, label }],
//     getValue?: (item) => item.address.state,   // used by useListControls
//     dependsOn?: 'otherKey',            // cleared when that filter changes
//     span?: 1 | 2 | 3,                  // width in a 6-column row (default 1)
//   }]
//   values: { state: 'Bihar' }   empty or missing = "All"
//   onChange(key, value)
const SPAN = {
  1: '',
  2: 'sm:col-span-2 lg:col-span-2',
  3: 'col-span-2 sm:col-span-3 lg:col-span-3',
}

const toOption = (o) => (typeof o === 'object' ? o : { value: String(o), label: String(o) })

const FilterBar = ({ filters = [], values = {}, onChange, allLabel = 'All', className }) => {
  return (
    <div className={cn('grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6', className)}>
      {filters.map((f) => (
        <FilterSelect
          key={f.key}
          filter={f}
          value={values[f.key] ?? ''}
          onChange={(v) => onChange(f.key, v)}
          allLabel={allLabel}
        />
      ))}
    </div>
  )
}

const FilterSelect = ({ filter, value, onChange, allLabel }) => {
  const id = useId()

  return (
    <div className={cn('min-w-0', SPAN[filter.span ?? 1])}>
      <label htmlFor={id} className="mb-1.5 block truncate text-xs font-semibold tracking-wide uppercase">
        {filter.label}
      </label>
      <div className="relative">
        <select
          id={id}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className={cn(
            'h-10 w-full appearance-none truncate rounded-md border border-border bg-background pr-8 pl-3 text-sm outline-none',
            'focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50',
          )}
        >
          <option value="">{allLabel}</option>
          {(filter.options ?? []).map(toOption).map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
        <ChevronDown className="pointer-events-none absolute top-1/2 right-2.5 size-4 -translate-y-1/2" />
      </div>
    </div>
  )
}

export default FilterBar
