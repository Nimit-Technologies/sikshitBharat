import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowUpRight, Leaf } from 'lucide-react'

const ImpactSection = ({ data }) => {
  return (
    <section id={data.id} className="w-full overflow-hidden bg-white py-12 sm:py-16 md:py-16 lg:py-[100px]">
      <div className="mx-auto max-w-[1500px] px-[18px] lg:px-0">
        <div className="grid grid-cols-1 items-center gap-9 md:grid-cols-2 md:gap-7 lg:gap-16 xl:gap-20">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="order-1 w-full md:order-1"
          >
            {/* Eyebrow */}
            <div className="mb-4 flex items-center gap-3 md:mb-4 lg:mb-6">
              <span className="h-px w-7 shrink-0 bg-gold" />

              <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-forest md:text-[9px] lg:text-[11px]">
                {data.eyebrow}
              </span>
            </div>

            {/* Heading */}
            <h2 className="font-display text-3xl leading-[1.12] text-forest sm:text-4xl md:text-[34px] lg:text-[48px] xl:text-[52px]">
              {data.title}
            </h2>

            {/* Description */}
            <p className="mt-5 max-w-[680px] text-sm leading-7 text-muted-ink md:mt-4 md:text-xs md:leading-6 lg:mt-8 lg:text-[17px] lg:leading-8">
              {data.description}
            </p>

            {/* Highlight Text */}
            <div className="mt-6 border-l-2 border-gold py-1 pl-4 md:mt-5 md:pl-4 lg:mt-7 lg:pl-6">
              <h3 className="font-display text-xl leading-[1.35] text-forest sm:text-2xl md:text-[19px] lg:text-[27px] lg:leading-[1.45]">
                {data.highlightText}
              </h3>
            </div>

            {/* Supporting Text */}
            <p className="mt-5 text-xs leading-6 text-muted-ink md:mt-4 md:text-[10px] md:leading-5 lg:mt-7 lg:text-[15px] lg:leading-7">
              {data.supportingText}
            </p>

            {/* Button */}
            {data.button && (
              <Link
                to={data.button.href || '#impact-commitment'}
                className="mt-5 inline-flex items-center gap-2 rounded-lg border border-line bg-ivory px-4 py-2.5 text-xs font-medium text-ink shadow-sm transition-all duration-300 hover:bg-sage md:mt-4 md:gap-2 md:px-3 md:py-2 md:text-[10px] lg:mt-7 lg:gap-3 lg:px-5 lg:py-3 lg:text-base"
              >
                {data.button.label}

                <ArrowUpRight size={17} className="md:h-4 md:w-4 lg:h-[19px] lg:w-[19px]" strokeWidth={1.8} />
              </Link>
            )}
          </motion.div>

          {/* Right Image */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative order-2 w-full md:order-2"
          >
            {/* Main Image */}
            <div className="relative aspect-[1.3/1] w-full overflow-hidden rounded-[12px_12px_70px_12px] lg:rounded-[12px_12px_90px_12px]">
              <img
                src={data.image}
                alt={data.imageAlt || 'Students studying together'}
                className="h-full w-full object-cover object-center"
              />
            </div>

            {/* Floating Card */}
            {data.imageCard && (
              <div className="absolute bottom-4 left-3 right-3 rounded-lg bg-white px-3 py-2.5 shadow-md sm:bottom-5 sm:left-5 sm:right-5 sm:px-5 sm:py-4 md:bottom-4 md:left-3 md:right-3 md:px-3 md:py-3 lg:bottom-6 lg:left-6 lg:right-6 lg:px-7 lg:py-6">
                <div className="flex items-center gap-2.5 sm:gap-4 md:gap-2.5 lg:gap-5">
                  {/* Icon */}
                  <div className="shrink-0 text-forest">
                    <Leaf
                      size={21}
                      className="sm:h-6 sm:w-6 md:h-5 md:w-5 lg:h-[29px] lg:w-[29px]"
                      strokeWidth={1.8}
                    />
                  </div>

                  {/* Card Content */}
                  <div className="min-w-0">
                    <h3 className="font-display text-sm font-semibold leading-tight text-forest sm:text-xl md:text-base lg:text-[24px]">
                      {data.imageCard.title}
                    </h3>

                    <p className="mt-1 text-[9px] leading-4 text-muted-ink sm:text-xs sm:leading-5 md:text-[9px] lg:text-[13px]">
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
