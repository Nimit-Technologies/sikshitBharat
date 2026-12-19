import { motion } from 'framer-motion'
import { Quote } from 'lucide-react'

const TestimonialSection = ({ data }) => {
  return (
    <section id={data.id} className="w-full bg-ivory py-12 sm:py-16 md:py-16 lg:py-24">
      <div className="max-w-[1500px] mx-auto px-[18px] lg:px-0">
        {/* Section Heading */}
        <div className="text-center mb-10 sm:mb-12 lg:mb-14">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex items-center justify-center gap-3 mb-6"
          >
            <span className="w-[29px] h-px bg-gold" />

            <span className="font-sans text-[10px] sm:text-[11px] font-extrabold uppercase tracking-[2px] text-forest">
              {data.eyebrow}
            </span>

            <span className="w-[29px] h-px bg-gold" />
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="font-display text-3xl sm:text-4xl md:text-[42px] lg:text-[48px] leading-[1.15] text-forest"
          >
            {data.title}
          </motion.h2>
        </div>

        {/* Testimonial Cards */}
        <div className="grid grid-cols-1 min-[540px]:grid-cols-3 gap-3 md:gap-5 lg:gap-6">
          {data.testimonials.map((item, index) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.5,
                delay: index * 0.12,
              }}
              className="bg-white border border-line rounded-[12px] p-4 md:p-5 lg:p-[35px] min-h-[260px] sm:min-h-[280px] lg:min-h-[300px] flex flex-col transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_45px_rgba(38,72,60,0.08)]"
            >
              {/* Quote Icon */}
              <Quote size={26} strokeWidth={1.5} className="text-gold mb-5 lg:mb-7 rotate-180 shrink-0" />

              {/* Card Content */}
              <h3 className="font-display text-[19px] md:text-[20px] lg:text-[27px] leading-tight text-forest font-normal mb-3 lg:mb-4">
                {item.title}
              </h3>

              <p className="font-sans text-[11px] md:text-[12px] lg:text-[14px] text-muted-ink leading-[1.6]">
                {item.description}
              </p>

              {/* Bottom Category */}
              <div className="mt-auto pt-5">
                <div className="w-full h-px bg-line mb-4 lg:mb-5" />

                <p className="font-sans text-[10px] md:text-[11px] lg:text-[12px] font-semibold text-muted-ink">
                  {item.category}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default TestimonialSection
