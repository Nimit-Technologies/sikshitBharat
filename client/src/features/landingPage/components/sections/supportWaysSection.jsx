import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Heart, HandHeart, UsersRound, Wallet, Handshake, ArrowUpRight } from 'lucide-react'
import Container from '@/shared/components/common/container'
import SectionIntro from '@/features/landingPage/components/sectionIntro'
import { reveal } from '@/shared/lib/motion'

const iconMap = {
  heart: Heart,
  handHeart: HandHeart,
  users: UsersRound,
  wallet: Wallet,
  handshake: Handshake,
}

const SupportWaysSection = ({ data }) => {
  return (
    <section id={data.id} className="w-full bg-ivory py-12 sm:py-20 lg:py-24 overflow-hidden">
      <Container>
        {/* Section Header */}
        <motion.div {...reveal({ y: 25 })} className="text-center max-w-4xl mx-auto">
          <SectionIntro data={data} isCentered />
        </motion.div>

        {/* Support Cards */}
        <div className="mt-12 grid grid-cols-1 gap-4 min-[540px]:grid-cols-2 sm:gap-5 lg:mt-14 lg:grid-cols-3 xl:grid-cols-5">
          {data.supportOptions.map((item, index) => {
            const Icon = iconMap[item.icon] || Heart

            return (
              <motion.div
                key={item.title}
                {...reveal({ y: 25 }, { duration: 0.5, delay: index * 0.1 })}
                className="flex flex-col min-[540px]:min-h-[220px] rounded-xl border border-line bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-md sm:p-6"
              >
                {/* Icon */}
                <div className="mb-4 min-[540px]:mb-7 text-forest">
                  <Icon size={29} strokeWidth={1.6} />
                </div>

                {/* Title */}
                <h3 className="font-display text-xl leading-tight text-forest sm:text-[23px]">
                  {item.title}
                </h3>

                {/* Description */}
                <p className="mt-4 text-sm leading-6 text-muted-ink">{item.description}</p>

                {/* Amount */}
                {item.amount && <p className="mt-4 text-xs font-semibold text-terracotta">{item.amount}</p>}
              </motion.div>
            )
          })}
        </div>

        {/* CTA */}
        <motion.div {...reveal({ y: 20 })} className="mt-10 flex flex-col items-center text-center">
          {data.button && (
            <Link
              to={data.button.href}
              className="inline-flex items-center justify-center gap-3 rounded-lg bg-forest px-7 py-4 sm:py-5 text-sm font-semibold text-white shadow-sm transition-all duration-300 hover:bg-forest-dark"
            >
              {data.button.label}

              <ArrowUpRight size={19} strokeWidth={2} />
            </Link>
          )}

          <p className="mt-5 text-xs leading-6 text-muted-ink sm:text-[13px]">{data.paymentText}</p>
        </motion.div>
      </Container>
    </section>
  )
}

export default SupportWaysSection
