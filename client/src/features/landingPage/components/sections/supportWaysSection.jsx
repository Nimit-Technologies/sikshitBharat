import { motion } from 'framer-motion'
import { Heart, HandHeart, UsersRound, Wallet, Handshake, ArrowUpRight } from 'lucide-react'

const iconMap = {
  heart: Heart,
  handHeart: HandHeart,
  users: UsersRound,
  wallet: Wallet,
  handshake: Handshake,
}

const SupportWaysSection = ({ data }) => {
  return (
    <section id={data.id} className="w-full bg-[#f8f7f1] py-16 sm:py-20 lg:py-24 overflow-hidden">
      <div className="max-w-[1500px] mx-auto px-[18px] lg:px-0">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-4xl mx-auto"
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

        {/* Support Cards */}
        <div className="grid grid-cols-1 min-[540px]:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4 sm:gap-5 mt-12 lg:mt-14">
          {data.supportOptions.map((item, index) => {
            const Icon = iconMap[item.icon] || Heart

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
                className="flex flex-col min-h-[220px] bg-white border border-line rounded-xl p-6 sm:p-6 hover:shadow-md hover:-translate-y-1 transition-all duration-300"
              >
                {/* Icon */}
                <div className="text-forest mb-7">
                  <Icon size={29} strokeWidth={1.6} />
                </div>

                {/* Title */}
                <h3 className="font-display text-xl sm:text-[23px] leading-tight text-forest">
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
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col items-center text-center mt-10"
        >
          {data.button && (
            <a
              href={data.button.href}
              className="inline-flex items-center justify-center gap-3 px-7 py-5 rounded-lg bg-forest text-white text-sm font-semibold shadow-sm hover:bg-forest-dark transition-all duration-300"
            >
              {data.button.label}
              <ArrowUpRight size={19} strokeWidth={2} />
            </a>
          )}

          <p className="mt-5 text-xs sm:text-[13px] text-muted-ink leading-6">{data.paymentText}</p>
        </motion.div>
      </div>
    </section>
  )
}

export default SupportWaysSection
