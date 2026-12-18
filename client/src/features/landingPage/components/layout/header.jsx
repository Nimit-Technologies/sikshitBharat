import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { GraduationCap, ArrowUpRight, Menu, X } from 'lucide-react'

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
      className="w-full bg-ivory border-b border-line sticky top-0 z-50"
    >
      <div className="max-w-[1500px] mx-auto px-[18px] lg:px-0">
        {/* Header Main */}
        <div
          className={`flex items-center justify-between transition-all duration-300 ${
            isMenuOpen ? 'h-[96px]' : 'h-[68px] lg:h-[108px]'
          }`}
        >
          {/* Logo */}
          <a href="#home" onClick={() => setIsMenuOpen(false)} className="flex items-center gap-3 shrink-0">
            <div className="w-[40px] h-[40px] lg:w-[50px] lg:h-[50px] rounded-full border border-line flex items-center justify-center">
              <GraduationCap size={28} strokeWidth={1.5} className="text-forest" />
            </div>

            <div>
              <h1 className="font-display text-[21px] lg:text-[27px] leading-tight text-forest font-normal">
                {data.logo.title}
              </h1>

              <p className="font-sans text-[8px] lg:text-[9px] text-muted-ink mt-1">{data.logo.tagline}</p>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-[26px] ml-auto mr-auto pl-10">
            {data.navigation.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => handleNavigation(item.label)}
                className={`relative py-2 font-sans text-[14px] whitespace-nowrap transition-colors ${
                  activeLink === item.label ? 'text-forest font-semibold' : 'text-muted-ink hover:text-forest'
                }`}
              >
                {item.label}

                {activeLink === item.label && (
                  <motion.span
                    layoutId="activeHeaderLink"
                    className="absolute bottom-0 left-0 w-full h-[2px] bg-gold"
                  />
                )}
              </a>
            ))}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden lg:flex items-center gap-[34px] shrink-0">
            <a href={data.login.href} className="font-sans text-[14px] text-ink hover:text-forest">
              {data.login.label}
            </a>

            <motion.a
              href={data.cta.href}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
              className="h-[50px] min-w-[147px] px-5 flex items-center justify-center gap-3 bg-forest hover:bg-forest-dark text-white rounded-[7px] font-sans text-[14px] font-semibold transition-colors"
            >
              {data.cta.label}
              <ArrowUpRight size={19} />
            </motion.a>
          </div>

          {/* Medium Screen Actions */}
          {!isMenuOpen && (
            <div className="hidden min-[540px]:flex lg:hidden items-center gap-3 ml-auto mr-3">
              <a
                href={data.login.href}
                className="font-sans text-[12px] sm:text-[13px] text-ink whitespace-nowrap"
              >
                {data.login.label}
              </a>

              <a
                href={data.cta.href}
                className="h-[42px] px-3 sm:px-4 flex items-center justify-center gap-2 bg-forest text-white rounded-[7px] font-sans text-[12px] sm:text-[13px] whitespace-nowrap"
              >
                {data.cta.label}
                <ArrowUpRight size={16} />
              </a>
            </div>
          )}

          {/* Mobile / Medium Menu Toggle */}
          <button
            type="button"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="lg:hidden text-ink p-2 shrink-0"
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
              className="lg:hidden overflow-hidden"
            >
              <div className="border-t border-line pt-5 pb-7">
                {/* Navigation Grid */}
                <nav className="grid grid-cols-2 gap-x-5 gap-y-1">
                  {data.navigation.map((item) => (
                    <a
                      key={item.label}
                      href={item.href}
                      onClick={() => handleNavigation(item.label)}
                      className={`min-h-[56px] flex items-center px-2 font-sans text-[15px] sm:text-[16px] transition-colors ${
                        activeLink === item.label ? 'text-forest font-semibold' : 'text-ink hover:text-forest'
                      }`}
                    >
                      {item.label}
                    </a>
                  ))}
                </nav>

                {/* Bottom Actions */}
                <div className="grid grid-cols-2 gap-2 mt-3">
                  <a
                    href={data.login.href}
                    onClick={() => setIsMenuOpen(false)}
                    className="h-[45px] flex items-center justify-center bg-white border border-line rounded-[8px] font-sans text-[14px] text-ink shadow-sm hover:border-forest transition-colors"
                  >
                    {data.login.label}
                  </a>

                  <a
                    href={data.cta.href}
                    onClick={() => setIsMenuOpen(false)}
                    className="h-[45px] flex items-center justify-center gap-2 bg-forest hover:bg-forest-dark text-white rounded-[8px] font-sans text-[14px] transition-colors"
                  >
                    {data.cta.label}
                    <ArrowUpRight size={18} />
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.header>
  )
}

export default Header
