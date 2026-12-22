import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Sparkles, ArrowUpRight, Heart } from 'lucide-react'

const iconMap = {
  sparkles: Sparkles,
  arrow: ArrowUpRight,
  heart: Heart,
}

const CtaSection = ({ data }) => {
  const EyebrowIcon = iconMap[data.eyebrowIcon] || Sparkles

  return (
    <section id={data.id} className="w-full overflow-hidden bg-forest">
      <div className="mx-auto max-w-[1500px] px-[18px] lg:px-0">
        <div className="flex min-h-[390px] flex-col items-center justify-center py-16 text-center sm:py-20 lg:min-h-[494px] lg:py-24">
          {/* Decorative Icon */}
          <motion.div
            initial={{ opacity: 0, scale: 0.5, y: -10 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-7 text-gold"
          >
            <EyebrowIcon size={34} strokeWidth={1.3} />
          </motion.div>

          {/* Heading */}
          <motion.h2
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-[680px] font-display text-[32px] font-normal leading-[1.16] tracking-tight text-white sm:text-[40px] lg:text-[52px]"
          >
            {data.title}
          </motion.h2>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="mt-6 max-w-[720px] font-sans text-[13px] leading-[1.8] text-white/75 sm:text-[14px]"
          >
            {data.description}
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="mt-9 flex w-full flex-col items-center justify-center gap-3.5 sm:w-auto sm:flex-row"
          >
            {data.buttons.map((button) => {
              const ButtonIcon = iconMap[button.icon]
              const isPrimary = button.variant === 'primary'

              return (
                <motion.div
                  key={button.label}
                  whileHover={{ y: -3 }}
                  whileTap={{ scale: 0.97 }}
                  className="w-full sm:w-auto"
                >
                  <Link
                    to={button.href}
                    className={`
                      flex min-h-[60px] w-full min-w-[210px]
                      items-center justify-center gap-3
                      rounded-[8px] px-7
                      font-sans text-[14px] font-semibold
                      transition-all duration-300
                      sm:w-auto
                      ${
                        isPrimary
                          ? 'bg-gold text-forest-dark hover:bg-[#e0b969]'
                          : 'border border-white/40 text-white hover:bg-white/10'
                      }
                    `}
                  >
                    {button.label}

                    {ButtonIcon && <ButtonIcon size={20} strokeWidth={1.8} />}
                  </Link>
                </motion.div>
              )
            })}
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default CtaSection
