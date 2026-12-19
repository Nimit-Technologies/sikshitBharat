import { motion } from 'framer-motion'
import { HandHeart, CircleCheck, ArrowUpRight } from 'lucide-react'

const PurposeSection = ({ data }) => {
  return (
    <section id={data.id} className="w-full bg-[#f8f7f1] py-12 sm:py-16 md:py-16 lg:py-24 overflow-hidden">
      <div className="max-w-[1500px] mx-auto px-[18px] lg:px-0">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-8 lg:gap-16 items-center">
          {/* Left Image */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative pb-5 sm:pb-7 pr-5 sm:pr-7"
          >
            <img
              src={data.image}
              alt={data.imageAlt}
              className="w-full h-[320px] sm:h-[400px] md:h-[350px] lg:h-[540px] object-cover rounded-xl"
            />

            {/* Floating Info Card */}
            <div className="absolute bottom-0 right-0 sm:right-5 bg-white border border-line rounded-lg shadow-md px-3 sm:px-5 md:px-3 lg:px-7 py-3 sm:py-5 flex items-center gap-2 sm:gap-4 min-w-[190px] md:min-w-[190px] lg:min-w-[230px]">
              <HandHeart
                size={28}
                strokeWidth={1.7}
                className="text-terracotta shrink-0 md:w-7 md:h-7 lg:w-[34px] lg:h-[34px]"
              />

              <div className="min-w-0">
                <h3 className="font-display text-base sm:text-xl md:text-base lg:text-[23px] leading-tight text-forest">
                  {data.imageCard.title}
                </h3>

                <p className="mt-1 text-[10px] sm:text-xs text-muted-ink">{data.imageCard.description}</p>
              </div>
            </div>
          </motion.div>

          {/* Right Content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="w-full"
          >
            {/* Eyebrow */}
            <div className="flex items-center gap-3 mb-4 md:mb-4 lg:mb-6">
              <span className="w-7 h-px bg-gold shrink-0" />

              <span className="text-[10px] md:text-[9px] lg:text-[11px] font-bold tracking-[0.22em] uppercase text-forest">
                {data.eyebrow}
              </span>
            </div>

            {/* Heading */}
            <h2 className="font-display text-3xl sm:text-4xl md:text-[34px] lg:text-[48px] leading-[1.12] text-forest">
              {data.title}
            </h2>

            {/* Description */}
            <p className="mt-4 md:mt-4 lg:mt-6 text-sm md:text-xs lg:text-[17px] leading-7 md:leading-6 lg:leading-8 text-muted-ink">
              {data.description}
            </p>

            {/* Mission and Vision */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 md:gap-4 lg:gap-9 mt-6 md:mt-5 lg:mt-9">
              {data.points.map((item) => (
                <div key={item.title}>
                  <h3 className="font-display text-xl md:text-lg lg:text-[23px] text-forest">{item.title}</h3>

                  <p className="mt-2 md:mt-2 lg:mt-3 text-sm md:text-[11px] lg:text-sm leading-5 text-muted-ink">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>

            {/* Supporting Text */}
            <div className="flex items-center gap-2 md:gap-2 lg:gap-3 mt-6 md:mt-5 lg:mt-8 text-forest">
              <CircleCheck size={18} strokeWidth={1.8} className="shrink-0" />

              <p className="text-xs md:text-[10px] lg:text-sm font-semibold leading-5">{data.highlight}</p>
            </div>

            {/* Button */}
            {data.button && (
              <a
                href={data.button.href}
                className="inline-flex items-center gap-3 mt-6 md:mt-5 lg:mt-7 px-4 md:px-4 lg:px-5 py-2.5 md:py-2.5 lg:py-3 rounded-lg border border-line bg-[#fafaf6] text-xs md:text-xs lg:text-sm font-medium text-ink shadow-sm hover:bg-white hover:shadow-md transition-all duration-300"
              >
                {data.button.label}
                <ArrowUpRight size={17} strokeWidth={1.8} />
              </a>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default PurposeSection
