import { motion } from 'framer-motion'
import { GraduationCap, HandHeart, Building2, Landmark, ArrowUpRight } from 'lucide-react'

const iconMap = {
  students: GraduationCap,
  donors: HandHeart,
  companies: Building2,
  trusts: Landmark,
}

const ParticipationSection = ({ data }) => {
  return (
    <section id={data.id} className="w-full bg-white py-16 sm:py-20 lg:py-24 overflow-hidden">
      <div className="max-w-[1500px] mx-auto px-[18px] lg:px-0">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto text-center"
        >
          <div className="flex items-center justify-center gap-3 mb-6">
            <span className="w-7 h-px bg-gold" />

            <span className="text-[11px] font-bold tracking-[0.22em] uppercase text-forest">
              {data.eyebrow}
            </span>
          </div>

          <h2 className="font-display text-3xl sm:text-4xl lg:text-[48px] leading-tight text-forest">
            {data.title}
          </h2>

          <p className="mt-5 text-sm sm:text-base lg:text-[17px] leading-7 text-muted-ink">
            {data.description}
          </p>
        </motion.div>

        {/* Participation Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 mt-12 lg:mt-14">
          {data.participants.map((item, index) => {
            const Icon = iconMap[item.icon] || GraduationCap

            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.1,
                }}
                whileHover={{
                  y: -5,
                  transition: {
                    type: 'spring',
                    stiffness: 300,
                    damping: 15,
                  },
                }}
                className={`flex flex-col min-h-[316px] rounded-xl border border-line p-7 sm:p-8 transition-shadow duration-300 hover:shadow-md ${
                  item.background === 'sage'
                    ? 'bg-[#e8eee7]'
                    : item.background === 'ivory'
                      ? 'bg-[#f8f7f1]'
                      : 'bg-white'
                }`}
              >
                {/* Icon */}
                <div className="w-14 h-14 rounded-lg bg-[#e8eee7] flex items-center justify-center text-forest">
                  <Icon size={29} strokeWidth={1.6} />
                </div>

                {/* Content */}
                <div className="mt-7">
                  <h3 className="font-display text-xl sm:text-[26px] leading-tight text-forest">
                    {item.title}
                  </h3>

                  <p className="mt-4 text-sm leading-5 text-muted-ink">{item.description}</p>
                </div>

                {/* Link */}
                <a
                  href={item.href}
                  className="inline-flex items-center gap-2 mt-auto pt-7 text-sm font-semibold text-forest w-fit hover:text-terracotta transition-colors duration-300"
                >
                  {item.buttonLabel}
                  <ArrowUpRight size={18} strokeWidth={1.8} />
                </a>
              </motion.div>
            )
          })}
        </div>

        {/* Bottom Note */}
        <p className="mt-6 text-center text-xs sm:text-[13px] leading-6 text-muted-ink">{data.note}</p>
      </div>
    </section>
  )
}

export default ParticipationSection
