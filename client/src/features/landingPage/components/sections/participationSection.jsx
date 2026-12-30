import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { GraduationCap, HandHeart, Building2, Landmark, ArrowUpRight } from 'lucide-react'
import Container from '@/shared/components/common/container'
import SectionIntro from '@/features/landingPage/components/sectionIntro'
import { reveal } from '@/shared/lib/motion'

const iconMap = {
  students: GraduationCap,
  donors: HandHeart,
  companies: Building2,
  trusts: Landmark,
}

const ParticipationSection = ({ data }) => {
  return (
    <section id={data.id} className="w-full bg-white py-12 sm:py-20 lg:py-24 overflow-hidden">
      <Container>
        {/* Section Header */}
        <motion.div {...reveal({ y: 25 })} className="max-w-4xl mx-auto text-center">
          <SectionIntro data={data} isCentered />
        </motion.div>

        {/* Participation Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 sm:gap-5 mt-10 lg:mt-14">
          {data.participants.map((item, index) => {
            const Icon = iconMap[item.icon] || GraduationCap

            return (
              <motion.div
                key={item.title}
                {...reveal({ y: 25 }, { duration: 0.5, delay: index * 0.1 })}
                whileHover={{
                  y: -5,
                  transition: {
                    type: 'spring',
                    stiffness: 300,
                    damping: 15,
                  },
                }}
                className={`flex flex-col rounded-xl border border-line p-6 sm:min-h-[316px] sm:p-8 transition-shadow duration-300 hover:shadow-md ${
                  item.background === 'sage'
                    ? 'bg-sage'
                    : item.background === 'ivory'
                      ? 'bg-ivory'
                      : 'bg-white'
                }`}
              >
                {/* Icon */}
                <div className="w-14 h-14 rounded-lg bg-sage flex items-center justify-center text-forest">
                  <Icon size={29} strokeWidth={1.6} />
                </div>

                {/* Content */}
                <div className="mt-5 sm:mt-7">
                  <h3 className="font-display text-xl sm:text-[26px] leading-tight text-forest">
                    {item.title}
                  </h3>

                  <p className="mt-4 text-sm leading-5 text-muted-ink">{item.description}</p>
                </div>

                {/* Link */}
                <Link
                  to={item.href}
                  className="inline-flex items-center gap-2 mt-auto pt-6 sm:pt-7 text-sm font-semibold text-forest w-fit hover:text-terracotta transition-colors duration-300"
                >
                  {item.buttonLabel}
                  <ArrowUpRight size={18} strokeWidth={1.8} />
                </Link>
              </motion.div>
            )
          })}
        </div>

        {/* Bottom Note */}
        <p className="mt-6 text-center text-xs sm:text-[13px] leading-6 text-muted-ink">{data.note}</p>
      </Container>
    </section>
  )
}

export default ParticipationSection
