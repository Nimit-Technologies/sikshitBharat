import { Link } from 'react-router-dom'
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
    <section id={data.id} className="w-full overflow-hidden bg-[#f8f7f1] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-[1500px] px-[18px] lg:px-0">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-4xl text-center"
        >
          <div className="mb-6 flex items-center justify-center gap-3">
            <span className="h-px w-7 bg-gold" />

            <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-forest">
              {data.eyebrow}
            </span>
          </div>

          <h2 className="font-display text-3xl leading-tight text-forest sm:text-4xl lg:text-[48px]">
            {data.title}
          </h2>

          <p className="mt-5 text-sm leading-7 text-muted-ink sm:text-base lg:text-[17px]">
            {data.description}
          </p>
        </motion.div>

        {/* Support Cards */}
        <div className="mt-12 grid grid-cols-1 gap-4 min-[540px]:grid-cols-2 sm:gap-5 lg:mt-14 lg:grid-cols-3 xl:grid-cols-5">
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
                className="flex min-h-[220px] flex-col rounded-xl border border-line bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-md sm:p-6"
              >
                {/* Icon */}
                <div className="mb-7 text-forest">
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
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-10 flex flex-col items-center text-center"
        >
          {data.button && (
            <Link
              to={data.button.href}
              className="inline-flex items-center justify-center gap-3 rounded-lg bg-forest px-7 py-5 text-sm font-semibold text-white shadow-sm transition-all duration-300 hover:bg-forest-dark"
            >
              {data.button.label}

              <ArrowUpRight size={19} strokeWidth={2} />
            </Link>
          )}

          <p className="mt-5 text-xs leading-6 text-muted-ink sm:text-[13px]">{data.paymentText}</p>
        </motion.div>
      </div>
    </section>
  )
}

export default SupportWaysSection
