import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { HandHeart, ChevronDown } from 'lucide-react'

const FaqSection = ({ data }) => {
  const [activeIndex, setActiveIndex] = useState(0)

  return (
    <section id={data.id} className="w-full bg-white py-12 sm:py-16 lg:py-20 overflow-hidden">
      <div className="max-w-[1500px] mx-auto px-[18px] lg:px-0">
        <div className="grid grid-cols-1 lg:grid-cols-[0.85fr_1.15fr] gap-10 md:gap-10 lg:gap-16">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-col"
          >
            {/* Eyebrow */}
            <div className="flex items-center gap-3 mb-5 lg:mb-6">
              <span className="w-7 h-px bg-gold shrink-0" />

              <span className="text-[10px] sm:text-[11px] font-bold tracking-[0.22em] uppercase text-forest">
                {data.eyebrow}
              </span>
            </div>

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
          <motion.div
            initial={{ opacity: 0, x: 25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="w-full"
          >
            {data.questions.map((item, index) => {
              const isOpen = activeIndex === index

              return (
                <div key={item.question} className="border-b border-[#dedede]">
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
      </div>
    </section>
  )
}

export default FaqSection
