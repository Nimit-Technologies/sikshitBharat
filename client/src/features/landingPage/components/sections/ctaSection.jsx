import { motion } from 'framer-motion'
import { Sparkles, ArrowUpRight, Heart } from 'lucide-react'
import Container from '@/shared/components/common/container'
import { reveal } from '@/shared/lib/motion'

const iconMap = {
  sparkles: Sparkles,
  arrow: ArrowUpRight,
  heart: Heart,
}

const CtaSection = ({ data }) => {
  const EyebrowIcon = iconMap[data.eyebrowIcon] || Sparkles

  return (
    <section id={data.id} className="w-full bg-forest overflow-hidden">
      <Container>
        <div className="min-h-[390px] lg:min-h-[494px] flex flex-col items-center justify-center text-center py-16 sm:py-20 lg:py-24">
          {/* Decorative Icon */}
          <motion.div {...reveal({ scale: 0.5, y: -10 })} className="mb-7 text-gold">
            <EyebrowIcon size={34} strokeWidth={1.3} />
          </motion.div>

          {/* Heading */}
          <motion.h2
            {...reveal({ y: 25 })}
            className="max-w-[680px] font-display text-white text-[32px] sm:text-[40px] lg:text-[52px] leading-[1.16] font-normal tracking-tight"
          >
            {data.title}
          </motion.h2>

          {/* Description */}
          <motion.p
            {...reveal({ y: 20 }, { delay: 0.15 })}
            className="max-w-[720px] font-sans text-[13px] sm:text-[14px] text-white/75 leading-[1.8] mt-6"
          >
            {data.description}
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            {...reveal({ y: 20 }, { delay: 0.25 })}
            className="flex flex-col sm:flex-row items-center justify-center gap-3.5 mt-9 w-full sm:w-auto"
          >
            {data.buttons.map((button) => {
              const ButtonIcon = iconMap[button.icon]

              const isPrimary = button.variant === 'primary'

              return (
                <motion.a
                  key={button.label}
                  href={button.href}
                  whileHover={{ y: -3 }}
                  whileTap={{ scale: 0.97 }}
                  className={`
                    min-h-[60px]
                    w-full sm:w-auto
                    min-w-[210px]
                    px-7
                    flex items-center justify-center
                    gap-3
                    rounded-[8px]
                    font-sans
                    text-[14px]
                    font-semibold
                    transition-all duration-300
                    ${
                      isPrimary
                        ? 'bg-gold text-forest-dark hover:bg-gold-dark'
                        : 'border border-white/40 text-white hover:bg-white/10'
                    }
                  `}
                >
                  {button.label}

                  {ButtonIcon && <ButtonIcon size={20} strokeWidth={1.8} />}
                </motion.a>
              )
            })}
          </motion.div>
        </div>
      </Container>
    </section>
  )
}

export default CtaSection
