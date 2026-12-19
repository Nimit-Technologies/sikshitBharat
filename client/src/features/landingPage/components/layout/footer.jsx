import { motion } from 'framer-motion'
import { GraduationCap, Leaf, ArrowUpRight, ArrowUp } from 'lucide-react'

const Footer = ({ data }) => {
  const handleBackToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    })
  }

  return (
    <footer className="w-full bg-ivory border-t-[3px] border-forest">
      <div className="max-w-[1500px] mx-auto px-[18px] lg:px-0">
        {/* Footer Main */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.55fr_0.85fr_0.85fr_0.85fr_0.85fr] gap-10 lg:gap-8 pt-14 pb-16 lg:pt-[70px] lg:pb-[72px]">
          {/* Brand Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="sm:col-span-2 lg:col-span-1"
          >
            {/* Logo */}
            <a href="#home" className="inline-flex items-center gap-3">
              <div className="w-[50px] h-[50px] rounded-full border border-line flex items-center justify-center shrink-0">
                <GraduationCap size={29} strokeWidth={1.5} className="text-forest" />
              </div>

              <div>
                <h2 className="font-display text-[24px] leading-tight text-forest">
                  {data.logo.title}
                  <span className="text-gold">.</span>
                </h2>

                <p className="font-sans text-[9px] text-muted-ink mt-1">{data.logo.tagline}</p>
              </div>
            </a>

            {/* Description */}
            <p className="body-copy max-w-[340px] mt-6">{data.description}</p>

            {/* Mission */}
            <div className="flex items-center gap-3 mt-5">
              <Leaf size={17} strokeWidth={1.7} className="text-forest shrink-0" />

              <p className="font-sans text-[12px] text-ink">{data.mission}</p>
            </div>
          </motion.div>

          {/* Footer Link Columns */}
          {data.columns.map((column, index) => (
            <motion.div
              key={column.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.5,
                delay: index * 0.08,
              }}
            >
              <h3 className="font-sans text-[14px] font-bold text-forest mb-7">{column.title}</h3>

              <div className="flex flex-col items-start gap-3">
                {column.links.map((link) => (
                  <div key={link.label} className="w-full">
                    <a
                      href={link.href}
                      className="inline-flex items-center gap-2 font-sans text-[14px] text-muted-ink hover:text-forest transition-colors duration-300"
                    >
                      {link.label}

                      {link.external && <ArrowUpRight size={15} strokeWidth={1.8} />}
                    </a>

                    {link.external && column.note && (
                      <p className="font-sans text-[11px] leading-[1.7] text-muted-ink max-w-[160px] mt-3">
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
        <div className="border-t border-[#dcded6] py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-5">
            {/* Copyright */}
            <p className="font-sans text-[11px] text-muted-ink text-center md:text-left">{data.copyright}</p>

            {/* Bottom Links */}
            <div className="flex flex-wrap items-center justify-center gap-5 sm:gap-8">
              {data.bottomLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="font-sans text-[11px] text-muted-ink hover:text-forest transition-colors"
                >
                  {link.label}
                </a>
              ))}

              {/* Back To Top */}
              <button
                type="button"
                onClick={handleBackToTop}
                className="inline-flex items-center gap-2 font-sans text-[11px] text-muted-ink hover:text-forest transition-colors"
              >
                {data.backToTop}
                <ArrowUp size={14} strokeWidth={1.8} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
