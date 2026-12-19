import { motion } from 'framer-motion'

const JourneySection = ({ data }) => {
  return (
    <section id={data.id} className="w-full bg-[#f8f7f1] py-16 sm:py-20 lg:py-24 overflow-hidden">
      <div className="max-w-[1500px] mx-auto px-[18px] lg:px-0">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto"
        >
          {/* Eyebrow */}
          <div className="flex items-center justify-center gap-3 mb-6">
            <span className="w-7 h-px bg-gold" />

            <span className="text-[11px] font-bold tracking-[0.22em] uppercase text-forest">
              {data.eyebrow}
            </span>
          </div>

          {/* Heading */}
          <h2 className="font-display text-3xl sm:text-4xl lg:text-[48px] leading-tight text-forest">
            {data.title}
          </h2>

          {/* Description */}
          <p className="mt-5 text-sm sm:text-base lg:text-[17px] leading-7 text-muted-ink">
            {data.description}
          </p>
        </motion.div>

        {/* Journey Timeline */}
        <div className="relative mt-12 lg:mt-14">
          {/* Horizontal Timeline Line */}
          <div className="hidden lg:block absolute top-[30px] left-[30px] right-[30px] h-px bg-line" />

          {/* Steps */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-8 lg:gap-5">
            {data.steps.map((step, index) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.1,
                }}
                className="relative flex flex-col items-start"
              >
                {/* Number Circle */}
                <div className="relative z-10 w-[60px] h-[60px] rounded-full border border-line bg-[#f8f7f1] flex items-center justify-center">
                  <span className="font-display text-[25px] leading-none text-forest">{step.number}</span>
                </div>

                {/* Step Content */}
                <div className="mt-7">
                  <h3 className="font-display text-xl sm:text-[22px] leading-tight text-forest">
                    {step.title}
                  </h3>

                  <p className="mt-4 text-sm leading-6 text-muted-ink">{step.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default JourneySection
