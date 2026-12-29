import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { useAuth, UserButton } from '@clerk/react'
import { GraduationCap, ArrowUpRight, Menu, X } from 'lucide-react'
import Container from '@/shared/components/common/container'

const Header = ({ data }) => {
  const { pathname, hash } = useLocation()
  const { isSignedIn } = useAuth()
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  // The menu links to sections of the landing page, so nothing is active on other pages.
  const activeHref = pathname === '/' ? `/${hash || '#home'}` : null

  // Signed-in users get a way back to their dashboard. Only the landing page needs it.
  const signedInAction = pathname === '/' ? data.dashboard : null
  const action = isSignedIn ? signedInAction : data.cta

  const closeMenu = () => setIsMenuOpen(false)

  return (
    <motion.header
      initial={{ opacity: 0, y: -15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="sticky top-0 z-50 w-full border-b border-line bg-ivory"
    >
      <Container>
        {/* Header Main */}
        <div
          className={`flex items-center justify-between transition-all duration-300 ${'h-[68px] lg:h-[108px]'}`}
        >
          {/* Logo */}
          <Link to="/" onClick={closeMenu} className="flex shrink-0 items-center gap-3">
            <div className="flex h-[40px] w-[40px] items-center justify-center rounded-full border border-line lg:h-[50px] lg:w-[50px]">
              <GraduationCap size={28} strokeWidth={1.5} className="text-forest" />
            </div>

            <div>
              <div className="font-display text-[21px] font-normal leading-tight text-forest lg:text-[27px]">
                {data.logo.title}
              </div>

              <p className="mt-1 hidden font-sans text-[11px] text-muted-ink min-[540px]:block lg:text-[9px]">
                {data.logo.tagline}
              </p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="ml-auto mr-auto hidden items-center gap-2.5 pl-2 lg:flex xl:gap-[26px] xl:pl-10">
            {data.navigation.map((item) => (
              <Link
                key={item.label}
                to={item.href}
                onClick={closeMenu}
                className={`relative whitespace-nowrap py-2 font-sans text-[14px] transition-colors ${
                  activeHref === item.href ? 'font-semibold text-forest' : 'text-muted-ink hover:text-forest'
                }`}
              >
                {item.label}

                {activeHref === item.href && (
                  <motion.span
                    layoutId="activeHeaderLink"
                    className="absolute bottom-0 left-0 h-[2px] w-full bg-gold"
                  />
                )}
              </Link>
            ))}
          </nav>

          {/* Desktop Actions */}
          {action && (
            <div className="hidden shrink-0 items-center gap-[34px] lg:flex">
              <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.97 }}>
                <Link
                  to={action.href}
                  className="flex h-[50px] min-w-[147px] items-center justify-center gap-2 rounded-[7px] bg-forest px-4 xl:gap-3 xl:px-5 font-sans text-[14px] font-semibold text-white transition-colors hover:bg-forest-dark"
                >
                  {action.label}
                  <ArrowUpRight size={19} />
                </Link>
              </motion.div>
            </div>
          )}

          {/* Medium Screen Actions */}
          {action && !isMenuOpen && (
            <div className="ml-auto mr-3 hidden items-center gap-3 min-[540px]:flex lg:hidden">
              <Link
                to={action.href}
                className="flex h-[42px] items-center justify-center gap-2 whitespace-nowrap rounded-[7px] bg-forest px-3 font-sans text-[13px] text-white sm:px-4"
              >
                {action.label}
                <ArrowUpRight size={16} />
              </Link>
            </div>
          )}

          {/* Signed-in user, on every screen size */}
          {isSignedIn && (
            <div
              className={`ml-auto mr-3 flex shrink-0 items-center lg:mr-0 ${
                action ? 'lg:ml-3 xl:ml-4' : 'lg:ml-0'
              } ${action && !isMenuOpen ? 'min-[540px]:max-lg:ml-0' : ''}`}
            >
              <UserButton appearance={{ elements: { avatarBox: { width: '40px', height: '40px' } } }} />
            </div>
          )}

          {/* Mobile / Medium Menu Toggle */}
          <button
            type="button"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="-mr-2.5 flex size-11 shrink-0 cursor-pointer items-center justify-center text-ink lg:hidden"
            aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? <X size={24} strokeWidth={1.7} /> : <Menu size={21} strokeWidth={1.7} />}
          </button>
        </div>

        {/* Responsive Navigation */}
        <AnimatePresence initial={false}>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3, ease: 'easeInOut' }}
              className="overflow-hidden lg:hidden"
            >
              <div className="max-h-[calc(100dvh-69px)] overflow-y-auto border-t border-line pb-7 pt-3">
                {/* Navigation Grid */}
                <nav className="grid grid-cols-2 gap-x-5 gap-y-1">
                  {data.navigation.map((item) => (
                    <Link
                      key={item.label}
                      to={item.href}
                      onClick={closeMenu}
                      className={`flex min-h-[48px] items-center px-2 font-sans text-[15px] transition-colors sm:text-[16px] ${
                        activeHref === item.href ? 'font-semibold text-forest' : 'text-ink hover:text-forest'
                      }`}
                    >
                      {item.label}
                    </Link>
                  ))}
                </nav>

                {/* Bottom Actions */}
                {action && (
                  <div className="mt-3 grid">
                    <Link
                      to={action.href}
                      onClick={closeMenu}
                      className="flex h-12 items-center justify-center gap-2 rounded-[8px] bg-forest font-sans text-[14px] text-white transition-colors hover:bg-forest-dark"
                    >
                      {action.label}
                      <ArrowUpRight size={18} />
                    </Link>
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </Container>
    </motion.header>
  )
}

export default Header
