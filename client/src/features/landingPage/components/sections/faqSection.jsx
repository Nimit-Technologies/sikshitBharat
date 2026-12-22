import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { HandHeart, ChevronDown } from 'lucide-react'
import Container from '@/shared/components/common/container'
import Eyebrow from '@/shared/components/common/eyebrow'
import { reveal } from '@/shared/lib/motion'

const FaqSection = ({ data }) => {
  const [activeIndex, setActiveIndex] = useState(0)

  return (
    <section id={data.id} className="w-full bg-white py-12 sm:py-16 lg:py-20 overflow-hidden">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-[0.85fr_1.15fr] gap-10 md:gap-10 lg:gap-16">
          {/* Left Content */}
          <motion.div {...reveal({ y: 25 })} className="flex flex-col">
            {/* Eyebrow */}
            <Eyebrow className="mb-5 lg:mb-6">{data.eyebrow}</Eyebrow>

            {/* Heading */}
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-[52px] leading-[1.15] text-forest max-w-[600px]">
              {data.title}
            </h2>

            {/* Description */}
            <p className="mt-5 text-sm sm:text-base leading-7 sm:leading-8 text-muted-ink max-w-[540px]">
              {data.description}
            </p>

            {/* Bottom Message */}
            <div className="flex items-center gap-4 mt-8 md:mt-9 lg:mt-14">
              <HandHeart size={30} strokeWidth={1.7} className="text-terracotta shrink-0" />

              <p className="text-sm text-muted-ink">{data.bottomMessage}</p>
            </div>
          </motion.div>

          {/* Right FAQ Accordion */}
          <motion.div {...reveal({ x: 25 }, { duration: 0.7 })} className="w-full">
            {data.questions.map((item, index) => {
              const isOpen = activeIndex === index

              return (
                <div key={item.question} className="border-b border-line-strong">
                  {/* Question Button */}
                  <button
                    type="button"
                    onClick={() => setActiveIndex(isOpen ? -1 : index)}
                    aria-expanded={isOpen}
                    className="w-full flex items-center justify-between gap-5 py-4 md:py-4 text-left"
                  >
                    <span className="font-display text-sm sm:text-[15px] md:text-sm lg:text-[15px] font-bold leading-5 text-forest">
                      {item.question}
                    </span>

                    <ChevronDown
                      size={16}
                      strokeWidth={1.8}
                      className={`shrink-0 text-ink transition-transform duration-300 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  {/* Answer */}
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{
                          duration: 0.3,
                          ease: 'easeInOut',
                        }}
                        className="overflow-hidden"
                      >
                        <p className="pb-4 text-xs sm:text-[13px] md:text-xs lg:text-[13px] leading-5 sm:leading-6 text-muted-ink">
                          {item.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )
            })}
          </motion.div>
        </div>
      </Container>
    </section>
  )
}

export default FaqSection
