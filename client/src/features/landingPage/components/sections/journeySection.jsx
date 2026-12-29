import { motion } from 'framer-motion'
import Container from '@/shared/components/common/container'
import SectionIntro from '@/features/landingPage/components/sectionIntro'
import { reveal } from '@/shared/lib/motion'

const JourneySection = ({ data }) => {
  return (
    <section id={data.id} className="w-full bg-ivory py-12 sm:py-20 lg:py-24 overflow-hidden">
      <Container>
        {/* Section Header */}
        <motion.div {...reveal({ y: 25 })} className="text-center max-w-3xl mx-auto">
          <SectionIntro data={data} isCentered />
        </motion.div>

        {/* Journey Timeline */}
        <div className="relative mt-12 lg:mt-14">
          {/* Horizontal Timeline Line */}
          <div className="hidden lg:block absolute top-[30px] left-[30px] right-[30px] h-px bg-line" />

          {/* Steps */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-7 sm:gap-8 lg:gap-5">
            {data.steps.map((step, index) => (
              <motion.div
                key={step.number}
                {...reveal({ y: 25 }, { duration: 0.5, delay: index * 0.1 })}
                className="relative flex items-start gap-4 sm:flex-col sm:gap-0"
              >
                {/* Number Circle */}
                <div className="relative z-10 shrink-0 w-12 h-12 sm:w-[60px] sm:h-[60px] rounded-full border border-line bg-ivory flex items-center justify-center">
                  <span className="font-display text-xl sm:text-[25px] leading-none text-forest">
                    {step.number}
                  </span>
                </div>

                {/* Step Content */}
                <div className="pt-2 sm:mt-7 sm:pt-0">
                  <h3 className="font-display text-xl sm:text-[22px] leading-tight text-forest">
                    {step.title}
                  </h3>

                  <p className="mt-2 sm:mt-4 text-sm leading-6 text-muted-ink">{step.description}</p>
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
