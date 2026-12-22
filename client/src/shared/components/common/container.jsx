import { cn } from '@/shared/lib/utils'

// Page-width wrapper shared by every section, header and footer.
const Container = ({ className, ...props }) => (
  <div className={cn('max-w-[1500px] mx-auto px-[18px] lg:px-0', className)} {...props} />
)

export default Container
