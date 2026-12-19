import { motion } from 'framer-motion'
import { GraduationCap, HandHeart, ShieldCheck, Leaf } from 'lucide-react'

const iconMap = {
  education: GraduationCap,
  sponsorship: HandHeart,
  approval: ShieldCheck,
  future: Leaf,
}

const FeatureStrip = ({ data }) => {
  return (
    <section id={data.id} className="w-full bg-white py-7 sm:py-8 border-y border-line overflow-hidden">
      <div className="max-w-[1500px] mx-auto px-[18px] lg:px-0">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-x-4 gap-y-7 md:gap-5 lg:gap-8">
          {data.features.map((item, index) => {
            const Icon = iconMap[item.icon] || GraduationCap

            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.1,
                }}
                className="flex items-center gap-2 sm:gap-3 lg:gap-4 min-w-0"
              >
                {/* Icon */}
                <div className="shrink-0 text-forest">
                  <Icon
                    size={28}
                    className="sm:w-[30px] sm:h-[30px] lg:w-[34px] lg:h-[34px]"
                    strokeWidth={1.6}
                  />
                </div>

                {/* Content */}
                <div className="min-w-0">
                  <h3 className="text-xs sm:text-sm font-semibold text-forest leading-5">{item.title}</h3>

                  <p className="mt-1 text-[10px] sm:text-xs text-muted-ink leading-4 sm:leading-5">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default FeatureStrip
