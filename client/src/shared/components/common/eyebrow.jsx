import { cn } from '@/shared/lib/utils'

// Small gold-ruled label shown above section headings.
// `className` styles the wrapper (margins); `textClassName` overrides the label type size.
const Eyebrow = ({ children, className, textClassName }) => (
  <div className={cn('flex items-center gap-3', className)}>
    <span className="w-7 h-px bg-gold shrink-0" />

    <span
      className={cn(
        'text-[10px] sm:text-[11px] font-bold tracking-[0.22em] uppercase text-forest',
        textClassName,
      )}
    >
      {children}
    </span>
  </div>
)

export default Eyebrow
