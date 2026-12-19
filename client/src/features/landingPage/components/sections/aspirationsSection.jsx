import { motion } from 'framer-motion'
import { Building2, Stethoscope, BookOpen, ArrowUpRight } from 'lucide-react'

const iconMap = {
  jee: Building2,
  neet: Stethoscope,
  cuet: BookOpen,
}

const AspirationsSection = ({ data }) => {
  return (
    <section id={data.id} className="w-full bg-[#eef2eb] py-12 sm:py-16 lg:py-24 overflow-hidden">
      <div className="max-w-[1500px] mx-auto px-[18px] lg:px-0">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-5"
        >
          <div className="max-w-[850px]">
            {/* Eyebrow */}
            <div className="flex items-center gap-3 mb-5 lg:mb-6">
              <span className="w-7 h-px bg-gold" />

              <span className="text-[10px] sm:text-[11px] font-bold tracking-[0.22em] uppercase text-forest">
                {data.eyebrow}
              </span>
            </div>

            {/* Heading */}
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[48px] leading-tight text-forest">
              {data.title}
            </h2>
          </div>

          {/* Right Text */}
          <p className="text-xs sm:text-sm lg:text-base text-muted-ink pb-1 shrink-0">{data.note}</p>
        </motion.div>

        {/* Aspiration Cards */}
        <div className="grid grid-cols-1 min-[540px]:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-5 lg:gap-6 mt-9 lg:mt-14">
          {data.programs.map((item, index) => {
            const Icon = iconMap[item.icon] || BookOpen

            return (
              <motion.a
                key={item.title}
                href={item.href || '#'}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.12,
                }}
                whileHover={{
                  y: -6,
                  transition: {
                    type: 'spring',
                    stiffness: 300,
                    damping: 14,
                  },
                }}
                className="block bg-white border border-line rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow duration-300 min-w-0"
              >
                {/* Icon Area */}
                <div className="relative h-[130px] sm:h-[145px] md:h-[125px] lg:h-[164px] bg-[#e8eee7] flex items-center justify-center overflow-hidden">
                  {/* Decorative Arch */}
                  <div className="absolute inset-x-4 sm:inset-x-5 top-4 sm:top-5 bottom-4 sm:bottom-5 border border-[#d8e0d7] rounded-t-[120px]" />

                  {/* Icon */}
                  <Icon
                    size={48}
                    strokeWidth={1.25}
                    className="relative z-10 text-forest sm:w-[55px] sm:h-[55px] lg:w-[62px] lg:h-[62px]"
                  />
                </div>

                {/* Card Content */}
                <div className="p-4 sm:p-5 md:p-4 lg:p-[30px]">
                  {/* Title and Arrow */}
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display text-2xl sm:text-3xl md:text-2xl lg:text-[34px] leading-tight text-forest">
                      {item.title}
                    </h3>

                    <ArrowUpRight
                      size={18}
                      strokeWidth={1.8}
                      className="shrink-0 text-ink lg:w-[21px] lg:h-[21px]"
                    />
                  </div>

                  {/* Subtitle */}
                  <p className="mt-1 text-xs sm:text-sm font-semibold text-forest">{item.subtitle}</p>

                  {/* Description */}
                  <p className="mt-3 lg:mt-4 text-xs sm:text-sm leading-5 sm:leading-6 text-muted-ink">
                    {item.description}
                  </p>

                  {/* Student Tags */}
                  <div className="flex flex-wrap gap-1.5 sm:gap-2 mt-4 lg:mt-6">
                    {item.classes.map((className) => (
                      <span
                        key={className}
                        className="px-2 sm:px-3 py-1 sm:py-1.5 rounded-md bg-[#f1f2ed] text-[9px] sm:text-[11px] text-muted-ink"
                      >
                        {className}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.a>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default AspirationsSection
