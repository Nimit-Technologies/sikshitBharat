import { motion } from 'framer-motion'
import { ArrowUpRight, Leaf } from 'lucide-react'

const ImpactSection = ({ data }) => {
  return (
    <section id={data.id} className="w-full bg-white py-12 sm:py-16 md:py-16 lg:py-[100px] overflow-hidden">
      <div className="max-w-[1500px] mx-auto px-[18px] lg:px-0">
        <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-9 md:gap-7 lg:gap-16 xl:gap-20">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="w-full order-1 md:order-1"
          >
            {/* Eyebrow */}
            <div className="flex items-center gap-3 mb-4 md:mb-4 lg:mb-6">
              <span className="w-7 h-px bg-gold shrink-0" />

              <span className="text-[10px] md:text-[9px] lg:text-[11px] font-bold tracking-[0.22em] uppercase text-forest">
                {data.eyebrow}
              </span>
            </div>

            {/* Heading */}
            <h2 className="font-display text-3xl sm:text-4xl md:text-[34px] lg:text-[48px] xl:text-[52px] leading-[1.12] text-forest">
              {data.title}
            </h2>

            {/* Description */}
            <p className="mt-5 md:mt-4 lg:mt-8 max-w-[680px] text-sm md:text-xs lg:text-[17px] leading-7 md:leading-6 lg:leading-8 text-muted-ink">
              {data.description}
            </p>

            {/* Highlight Text */}
            <div className="mt-6 md:mt-5 lg:mt-7 border-l-2 border-gold pl-4 md:pl-4 lg:pl-6 py-1">
              <h3 className="font-display text-xl sm:text-2xl md:text-[19px] lg:text-[27px] leading-[1.35] lg:leading-[1.45] text-forest">
                {data.highlightText}
              </h3>
            </div>

            {/* Supporting Text */}
            <p className="mt-5 md:mt-4 lg:mt-7 text-xs md:text-[10px] lg:text-[15px] leading-6 md:leading-5 lg:leading-7 text-muted-ink">
              {data.supportingText}
            </p>

            {/* Button */}
            {data.button && (
              <a
                href={data.button.href || '#impact-commitment'}
                className="inline-flex items-center gap-2 md:gap-2 lg:gap-3 mt-5 md:mt-4 lg:mt-7 px-4 md:px-3 lg:px-5 py-2.5 md:py-2 lg:py-3 rounded-lg border border-line bg-ivory text-ink text-xs md:text-[10px] lg:text-base font-medium shadow-sm hover:bg-sage transition-all duration-300"
              >
                {data.button.label}

                <ArrowUpRight size={17} className="md:w-4 md:h-4 lg:w-[19px] lg:h-[19px]" strokeWidth={1.8} />
              </a>
            )}
          </motion.div>

          {/* Right Image */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative w-full order-2 md:order-2"
          >
            {/* Main Image */}
            <div className="relative w-full aspect-[1.3/1] overflow-hidden rounded-[12px_12px_70px_12px] lg:rounded-[12px_12px_90px_12px]">
              <img
                src={data.image}
                alt={data.imageAlt || 'Students studying together'}
                className="w-full h-full object-cover object-center"
              />
            </div>

            {/* Floating Card */}
            {data.imageCard && (
              <div className="absolute bottom-4 left-3 right-3 sm:bottom-5 sm:left-5 sm:right-5 md:bottom-4 md:left-3 md:right-3 lg:bottom-6 lg:left-6 lg:right-6 bg-white rounded-lg px-3 py-2.5 sm:px-5 sm:py-4 md:px-3 md:py-3 lg:px-7 lg:py-6 shadow-md">
                <div className="flex items-center gap-2.5 sm:gap-4 md:gap-2.5 lg:gap-5">
                  {/* Icon */}
                  <div className="shrink-0 text-forest">
                    <Leaf
                      size={21}
                      className="sm:w-6 sm:h-6 md:w-5 md:h-5 lg:w-[29px] lg:h-[29px]"
                      strokeWidth={1.8}
                    />
                  </div>

                  {/* Card Content */}
                  <div className="min-w-0">
                    <h3 className="font-display text-sm sm:text-xl md:text-base lg:text-[24px] leading-tight font-semibold text-forest">
                      {data.imageCard.title}
                    </h3>

                    <p className="mt-1 text-[9px] sm:text-xs md:text-[9px] lg:text-[13px] leading-4 sm:leading-5 text-muted-ink">
                      {data.imageCard.description}
                    </p>
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default ImpactSection
