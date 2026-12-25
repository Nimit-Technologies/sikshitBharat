import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { GraduationCap, ArrowUpRight, Menu, X } from 'lucide-react'
import Container from '@/shared/components/common/container'

const Header = ({ data }) => {
  const [activeLink, setActiveLink] = useState(data.navigation?.[0]?.label || 'Home')
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const handleNavigation = (label) => {
    setActiveLink(label)
    setIsMenuOpen(false)
  }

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
          className={`flex items-center justify-between transition-all duration-300 ${
            isMenuOpen ? 'h-[96px]' : 'h-[68px] lg:h-[108px]'
          }`}
        >
          {/* Logo */}
          <Link to="/" onClick={() => setIsMenuOpen(false)} className="flex shrink-0 items-center gap-3">
            <div className="flex h-[40px] w-[40px] items-center justify-center rounded-full border border-line lg:h-[50px] lg:w-[50px]">
              <GraduationCap size={28} strokeWidth={1.5} className="text-forest" />
            </div>

            <div>
              <h1 className="font-display text-[21px] font-normal leading-tight text-forest lg:text-[27px]">
                {data.logo.title}
              </h1>

              <p className="mt-1 font-sans text-[8px] text-muted-ink lg:text-[9px]">{data.logo.tagline}</p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="ml-auto mr-auto hidden items-center gap-[26px] pl-10 lg:flex">
            {data.navigation.map((item) => (
              <Link
                key={item.label}
                to={item.href}
                onClick={() => handleNavigation(item.label)}
                className={`relative whitespace-nowrap py-2 font-sans text-[14px] transition-colors ${
                  activeLink === item.label ? 'font-semibold text-forest' : 'text-muted-ink hover:text-forest'
                }`}
              >
                {item.label}

                {activeLink === item.label && (
                  <motion.span
                    layoutId="activeHeaderLink"
                    className="absolute bottom-0 left-0 h-[2px] w-full bg-gold"
                  />
                )}
              </Link>
            ))}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden shrink-0 items-center gap-[34px] lg:flex">
            <Link to={data.login.href} className="font-sans text-[14px] text-ink hover:text-forest">
              {data.login.label}
            </Link>

            <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.97 }}>
              <Link
                to={data.cta.href}
                className="flex h-[50px] min-w-[147px] items-center justify-center gap-3 rounded-[7px] bg-forest px-5 font-sans text-[14px] font-semibold text-white transition-colors hover:bg-forest-dark"
              >
                {data.cta.label}
                <ArrowUpRight size={19} />
              </Link>
            </motion.div>
          </div>

          {/* Medium Screen Actions */}
          {!isMenuOpen && (
            <div className="ml-auto mr-3 hidden items-center gap-3 min-[540px]:flex lg:hidden">
              <Link
                to={data.login.href}
                className="whitespace-nowrap font-sans text-[12px] text-ink sm:text-[13px]"
              >
                {data.login.label}
              </Link>

              <Link
                to={data.cta.href}
                className="flex h-[42px] items-center justify-center gap-2 whitespace-nowrap rounded-[7px] bg-forest px-3 font-sans text-[12px] text-white sm:px-4 sm:text-[13px]"
              >
                {data.cta.label}
                <ArrowUpRight size={16} />
              </Link>
            </div>
          )}

          {/* Mobile / Medium Menu Toggle */}
          <button
            type="button"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="shrink-0 p-2 text-ink lg:hidden"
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
              <div className="border-t border-line pb-7 pt-5">
                {/* Navigation Grid */}
                <nav className="grid grid-cols-2 gap-x-5 gap-y-1">
                  {data.navigation.map((item) => (
                    <Link
                      key={item.label}
                      to={item.href}
                      onClick={() => handleNavigation(item.label)}
                      className={`flex min-h-[56px] items-center px-2 font-sans text-[15px] transition-colors sm:text-[16px] ${
                        activeLink === item.label ? 'font-semibold text-forest' : 'text-ink hover:text-forest'
                      }`}
                    >
                      {item.label}
                    </Link>
                  ))}
                </nav>

                {/* Bottom Actions */}
                <div className="mt-3 grid grid-cols-2 gap-2">
                  <Link
                    to={data.login.href}
                    onClick={() => setIsMenuOpen(false)}
                    className="flex h-[45px] items-center justify-center rounded-[8px] border border-line bg-white font-sans text-[14px] text-ink shadow-sm transition-colors hover:border-forest"
                  >
                    {data.login.label}
                  </Link>

                  <Link
                    to={data.cta.href}
                    onClick={() => setIsMenuOpen(false)}
                    className="flex h-[45px] items-center justify-center gap-2 rounded-[8px] bg-forest font-sans text-[14px] text-white transition-colors hover:bg-forest-dark"
                  >
                    {data.cta.label}
                    <ArrowUpRight size={18} />
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </Container>
    </motion.header>
  )
}

export default Header
