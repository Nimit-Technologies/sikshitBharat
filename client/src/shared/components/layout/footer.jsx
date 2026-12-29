import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { GraduationCap, Leaf, ArrowUpRight, ArrowUp } from 'lucide-react'
import Container from '@/shared/components/common/container'
import { reveal } from '@/shared/lib/motion'

const Footer = ({ data }) => {
  const handleBackToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    })
  }

  return (
    <footer className="w-full border-t-[3px] border-forest bg-ivory">
      <Container>
        {/* Footer Main */}
        <div className="grid grid-cols-2 gap-x-5 gap-y-8 pb-10 pt-10 sm:gap-10 sm:pb-16 sm:pt-14 lg:grid-cols-[1.55fr_0.85fr_0.85fr_0.85fr_0.85fr] lg:gap-8 lg:pb-[72px] lg:pt-[70px]">
          {/* Brand Section */}
          <motion.div {...reveal({ y: 20 }, { duration: 0.5 })} className="col-span-2 lg:col-span-1">
            {/* Logo */}
            <Link to="/" className="inline-flex items-center gap-3">
              <div className="flex h-[50px] w-[50px] shrink-0 items-center justify-center rounded-full border border-line">
                <GraduationCap size={29} strokeWidth={1.5} className="text-forest" />
              </div>

              <div>
                <h2 className="font-display text-[24px] leading-tight text-forest">
                  {data.logo.title}
                  <span className="text-gold">.</span>
                </h2>

                <p className="mt-1 font-sans text-[11px] lg:text-[9px] text-muted-ink">{data.logo.tagline}</p>
              </div>
            </Link>

            {/* Description */}
            <p className="body-copy mt-6 max-w-[340px]">{data.description}</p>

            {/* Mission */}
            <div className="mt-5 flex items-center gap-3">
              <Leaf size={17} strokeWidth={1.7} className="shrink-0 text-forest" />

              <p className="font-sans text-[12px] text-ink">{data.mission}</p>
            </div>
          </motion.div>

          {/* Footer Link Columns */}
          {data.columns.map((column, index) => (
            <motion.div key={column.title} {...reveal({ y: 20 }, { duration: 0.5, delay: index * 0.08 })}>
              <h3 className="mb-3 font-sans lg:mb-7 text-[14px] font-bold text-forest">{column.title}</h3>

              <div className="flex flex-col items-start desktop:gap-3">
                {column.links.map((link) => (
                  <div key={link.label} className="w-full">
                    <Link
                      to={link.href}
                      className="inline-flex min-h-11 items-center gap-2 font-sans text-[14px] text-muted-ink transition-colors duration-300 hover:text-forest desktop:min-h-0"
                    >
                      {link.label}

                      {link.external && <ArrowUpRight size={15} strokeWidth={1.8} />}
                    </Link>

                    {link.external && column.note && (
                      <p className="mt-1 max-w-[160px] font-sans text-xs leading-[1.7] text-muted-ink desktop:mt-3 desktop:text-[11px]">
                        {column.note}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Footer Bottom */}
        <div className="border-t border-line-strong py-6">
          <div className="flex flex-col items-center justify-between gap-2 md:flex-row md:gap-5">
            {/* Copyright */}
            <p className="text-center font-sans text-xs text-muted-ink md:text-left">{data.copyright}</p>

            {/* Bottom Links */}
            <div className="flex flex-wrap items-center justify-center gap-x-5 sm:gap-x-8">
              {data.bottomLinks.map((link) => (
                <Link
                  key={link.label}
                  to={link.href}
                  className="inline-flex min-h-11 items-center font-sans text-xs text-muted-ink transition-colors hover:text-forest desktop:min-h-0"
                >
                  {link.label}
                </Link>
              ))}

              {/* Back To Top */}
              <button
                type="button"
                onClick={handleBackToTop}
                className="inline-flex min-h-11 cursor-pointer items-center gap-2 font-sans text-xs text-muted-ink transition-colors hover:text-forest desktop:min-h-0"
              >
                {data.backToTop}
                <ArrowUp size={14} strokeWidth={1.8} />
              </button>
            </div>
          </div>
        </div>
      </Container>
    </footer>
  )
}

export default Footer
