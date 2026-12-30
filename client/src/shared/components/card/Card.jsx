import { Link } from 'react-router-dom'
import { cn } from '@/shared/lib/utils'

// One reusable card. Import it and use it once per card; every prop is optional,
// and only what you pass is shown.
//
//   <Card
//     title="Change requests"
//     action={{ label: 'Open list', to: '/admin-dashboard/change-requests' }}
//     stats={[{ value: 4, label: 'Exam switch requests' }]}
//     description="Waiting for approval"
//   />
//
//   <Card size="sm" stats={[{ value: 3, label: 'Applied' }]} />     small count box
//   <Card size="sm" to="/somewhere" stats={[...]} />                 whole card is a link
//   <Card title="Anything">{children}</Card>                         your own content,
//                                                                    even other Cards
//
// Props:
//   title         heading text
//   action        { label?, to }  link at the top right ("Open list →" by default)
//   stats         [{ value, label }]  numbers shown side by side; numbers get two digits (4 → 04)
//   description   small text at the bottom
//   size          'md' (default) | 'sm'  compact: less padding, smaller numbers
//   to            makes the whole card a link (use without `action`)
//   className     extra classes, e.g. "h-full"
//   children      shown after the stats
const SIZES = {
  md: { card: 'rounded-lg p-4 sm:p-5', value: 'text-3xl', stats: 'gap-x-10 gap-y-4' },
  sm: { card: 'rounded-md px-2.5 py-2', value: 'text-xl', stats: 'gap-x-6 gap-y-2' },
}

const formatValue = (v) => (typeof v === 'number' ? String(v).padStart(2, '0') : (v ?? '—'))

const Card = ({ title, action, stats = [], description, size = 'md', to, className, children }) => {
  const s = SIZES[size] ?? SIZES.md
  const classes = cn(
    'flex flex-col border border-border bg-background',
    s.card,
    to && 'transition-colors hover:bg-muted',
    className,
  )

  const content = (
    <>
      {(title || action) && (
        <header className="mb-3 flex items-start justify-between gap-3">
          {title && <h2 className="leading-snug font-semibold">{title}</h2>}
          {action && (
            <Link
              to={action.to}
              className="shrink-0 text-sm text-foreground/80 hover:text-foreground hover:underline"
            >
              {action.label ?? 'Open list'} →
            </Link>
          )}
        </header>
      )}

      {stats.length > 0 && (
        <div className={cn('flex flex-wrap', s.stats)}>
          {stats.map((stat) => (
            <div key={stat.label} className="max-w-36 min-w-0">
              <p className={cn('leading-none font-bold', s.value)}>{formatValue(stat.value)}</p>
              <p className="mt-1.5 text-sm">{stat.label}</p>
            </div>
          ))}
        </div>
      )}

      {children}

      {description && <p className="mt-3 text-sm text-muted-foreground">{description}</p>}
    </>
  )

  return to ? (
    <Link to={to} className={classes}>
      {content}
    </Link>
  ) : (
    <section className={classes}>{content}</section>
  )
}

export default Card
