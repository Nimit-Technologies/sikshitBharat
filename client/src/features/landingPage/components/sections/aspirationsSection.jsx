import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Building2, Stethoscope, BookOpen, ArrowUpRight } from 'lucide-react'

const iconMap = {
  jee: Building2,
  neet: Stethoscope,
  cuet: BookOpen,
}

const AspirationsSection = ({ data }) => {
  return (
    <section id={data.id} className="w-full overflow-hidden bg-[#eef2eb] py-12 sm:py-16 lg:py-24">
      <div className="mx-auto max-w-[1500px] px-[18px] lg:px-0">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between"
        >
          <div className="max-w-[850px]">
            {/* Eyebrow */}
            <div className="mb-5 flex items-center gap-3 lg:mb-6">
              <span className="h-px w-7 bg-gold" />

              <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-forest sm:text-[11px]">
                {data.eyebrow}
              </span>
            </div>

            {/* Heading */}
            <h2 className="font-display text-3xl leading-tight text-forest sm:text-4xl lg:text-[48px]">
              {data.title}
            </h2>
          </div>

          {/* Right Text */}
          <p className="shrink-0 pb-1 text-xs text-muted-ink sm:text-sm lg:text-base">{data.note}</p>
        </motion.div>

        {/* Aspiration Cards */}
        <div className="mt-9 grid grid-cols-1 gap-4 min-[540px]:grid-cols-2 sm:gap-5 md:grid-cols-3 lg:mt-14 lg:gap-6">
          {data.programs.map((item, index) => {
            const Icon = iconMap[item.icon] || BookOpen

            return (
              <motion.div
                key={item.title}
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
                className="min-w-0"
              >
                <Link
                  to={item.href || '#'}
                  className="block overflow-hidden rounded-xl border border-line bg-white shadow-sm transition-shadow duration-300 hover:shadow-lg"
                >
                  {/* Icon Area */}
                  <div className="relative flex h-[130px] items-center justify-center overflow-hidden bg-[#e8eee7] sm:h-[145px] md:h-[125px] lg:h-[164px]">
                    {/* Decorative Arch */}
                    <div className="absolute inset-x-4 bottom-4 top-4 rounded-t-[120px] border border-[#d8e0d7] sm:inset-x-5 sm:bottom-5 sm:top-5" />

                    {/* Icon */}
                    <Icon
                      size={48}
                      strokeWidth={1.25}
                      className="relative z-10 text-forest sm:h-[55px] sm:w-[55px] lg:h-[62px] lg:w-[62px]"
                    />
                  </div>

                  {/* Card Content */}
                  <div className="p-4 sm:p-5 md:p-4 lg:p-[30px]">
                    {/* Title and Arrow */}
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-display text-2xl leading-tight text-forest sm:text-3xl md:text-2xl lg:text-[34px]">
                        {item.title}
                      </h3>

                      <ArrowUpRight
                        size={18}
                        strokeWidth={1.8}
                        className="shrink-0 text-ink lg:h-[21px] lg:w-[21px]"
                      />
                    </div>

                    {/* Subtitle */}
                    <p className="mt-1 text-xs font-semibold text-forest sm:text-sm">{item.subtitle}</p>

                    {/* Description */}
                    <p className="mt-3 text-xs leading-5 text-muted-ink sm:text-sm sm:leading-6 lg:mt-4">
                      {item.description}
                    </p>

                    {/* Student Tags */}
                    <div className="mt-4 flex flex-wrap gap-1.5 sm:gap-2 lg:mt-6">
                      {item.classes.map((className) => (
                        <span
                          key={className}
                          className="rounded-md bg-[#f1f2ed] px-2 py-1 text-[9px] text-muted-ink sm:px-3 sm:py-1.5 sm:text-[11px]"
                        >
                          {className}
                        </span>
                      ))}
                    </div>
                  </div>
                </Link>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default AspirationsSection
