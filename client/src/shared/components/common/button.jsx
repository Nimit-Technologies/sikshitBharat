import { Link } from 'react-router-dom'
import { cn } from '@/shared/lib/utils'

const variants = {
  primary: 'rounded-lg bg-student-blue px-[22px] py-3 text-white hover:bg-student-navy',
  outline:
    'rounded-lg border border-blue-200 bg-white px-[18px] py-3 text-student-blue hover:text-student-navy',
  text: 'px-3.5 py-3 text-student-blue hover:text-student-navy',
  link: 'min-h-11 text-[13px] text-student-blue underline hover:text-student-navy desktop:min-h-0',
}

// Renders a link when `to` is given, otherwise a button.
const Button = ({ to, variant = 'primary', className, ...props }) => {
  const styles = cn(
    'inline-flex cursor-pointer items-center justify-center text-center text-[15px] font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-student-blue disabled:cursor-not-allowed disabled:opacity-50',
    variants[variant],
    className,
  )

  return to ? (
    <Link to={to} className={styles} {...props} />
  ) : (
    <button type="button" className={styles} {...props} />
  )
}

export default Button
