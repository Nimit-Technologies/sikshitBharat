import { EMPTY } from './profileFormat'

// Read-only label + value boxes used by every student profile tab.

export const Field = ({ label, value }) => (
  <div className="min-w-0">
    <p className="mb-1 text-[11px] font-medium tracking-wide text-muted-foreground uppercase">{label}</p>
    <div className="min-h-8 rounded-md border border-border bg-muted/40 px-2.5 py-1.5 text-sm break-words">
      {value || EMPTY}
    </div>
  </div>
)

// fields: [[label, value], ...] shown in a 3 / 2 / 1 column grid.
export const FieldSection = ({ title, fields }) => (
  <section>
    <h3 className="mb-2 text-sm font-semibold">{title}</h3>
    <div className="grid grid-cols-1 gap-x-4 gap-y-3 sm:grid-cols-2 lg:grid-cols-3">
      {fields.map(([label, value]) => (
        <Field key={label} label={label} value={value} />
      ))}
    </div>
  </section>
)
