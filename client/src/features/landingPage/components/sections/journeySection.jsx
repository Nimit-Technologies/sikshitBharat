import { motion } from 'framer-motion'
import Container from '@/shared/components/common/container'
import Eyebrow from '@/shared/components/common/eyebrow'
import { reveal } from '@/shared/lib/motion'

const JourneySection = ({ data }) => {
  return (
    <section id={data.id} className="w-full bg-ivory py-16 sm:py-20 lg:py-24 overflow-hidden">
      <Container>
        {/* Section Header */}
        <motion.div {...reveal({ y: 25 })} className="text-center max-w-3xl mx-auto">
          {/* Eyebrow */}
          <Eyebrow className="justify-center mb-6" textClassName="text-[11px]">
            {data.eyebrow}
          </Eyebrow>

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
                {...reveal({ y: 25 }, { duration: 0.5, delay: index * 0.1 })}
                className="relative flex flex-col items-start"
              >
                {/* Number Circle */}
                <div className="relative z-10 w-[60px] h-[60px] rounded-full border border-line bg-ivory flex items-center justify-center">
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
      </Container>
    </section>
  )
}

export default JourneySection
