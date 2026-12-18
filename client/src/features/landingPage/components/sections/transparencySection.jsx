import { motion } from 'framer-motion'
import { Check, ShieldCheck } from 'lucide-react'

const TransparencySection = ({ data }) => {
  return (
    <section id={data.id} className="w-full bg-[#eef1eb] py-16 sm:py-20 lg:py-24 overflow-hidden">
      <div className="max-w-[1500px] mx-auto px-[18px] lg:px-0">
        <div className="grid grid-cols-1 lg:grid-cols-[0.9fr_1.1fr] gap-12 lg:gap-16 xl:gap-20">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="w-full"
          >
            {/* Eyebrow */}
            <div className="flex items-center gap-3 mb-7">
              <span className="w-7 h-px bg-gold" />

              <span className="text-[11px] font-bold tracking-[0.22em] uppercase text-forest">
                {data.eyebrow}
              </span>
            </div>

            {/* Heading */}
            <h2 className="font-display text-4xl sm:text-5xl lg:text-[48px] xl:text-[52px] leading-[1.2] text-forest">
              {data.title}
            </h2>

            {/* Description */}
            <p className="mt-7 max-w-[650px] text-base sm:text-[17px] leading-8 text-muted-ink">
              {data.description}
            </p>

            {/* Trust Message */}
            <div className="flex items-center gap-3 mt-7">
              <ShieldCheck size={22} strokeWidth={1.9} className="shrink-0 text-forest" />

              <p className="text-sm sm:text-[15px] font-semibold text-forest">{data.trustMessage}</p>
            </div>
          </motion.div>

          {/* Right Process List */}
          <div className="w-full">
            <div className="flex flex-col">
              {data.steps.map((step, index) => (
                <motion.div
                  key={step.number}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.12,
                  }}
                  className={`grid grid-cols-[34px_minmax(0,1fr)_22px] sm:grid-cols-[42px_minmax(0,1fr)_24px] gap-3 sm:gap-4 py-6 ${
                    index !== data.steps.length - 1 ? 'border-b border-[#d8ded5]' : ''
                  }`}
                >
                  {/* Number */}
                  <span className="font-display text-xl sm:text-[23px] text-terracotta pt-1">
                    {step.number}
                  </span>

                  {/* Step Content */}
                  <div className="min-w-0">
                    <h3 className="font-display text-xl sm:text-[24px] leading-tight text-forest">
                      {step.title}
                    </h3>

                    <p className="mt-2 text-sm sm:text-[15px] leading-6 text-muted-ink">{step.description}</p>
                  </div>

                  {/* Check Icon */}
                  <div className="flex justify-center pt-1">
                    <Check size={19} strokeWidth={2.3} className="text-forest" />
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default TransparencySection
