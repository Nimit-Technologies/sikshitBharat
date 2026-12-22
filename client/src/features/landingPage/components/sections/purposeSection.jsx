import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { HandHeart, CircleCheck, ArrowUpRight } from 'lucide-react'

const PurposeSection = ({ data }) => {
  return (
    <section id={data.id} className="w-full overflow-hidden bg-[#f8f7f1] py-12 sm:py-16 md:py-16 lg:py-24">
      <div className="mx-auto max-w-[1500px] px-[18px] lg:px-0">
        <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-2 md:gap-8 lg:gap-16">
          {/* Left Image */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative pb-5 pr-5 sm:pb-7 sm:pr-7"
          >
            <img
              src={data.image}
              alt={data.imageAlt}
              className="h-[320px] w-full rounded-xl object-cover sm:h-[400px] md:h-[350px] lg:h-[540px]"
            />

            {/* Floating Info Card */}
            <div className="absolute bottom-0 right-0 flex min-w-[190px] items-center gap-2 rounded-lg border border-line bg-white px-3 py-3 shadow-md sm:right-5 sm:gap-4 sm:px-5 sm:py-5 md:min-w-[190px] md:px-3 lg:min-w-[230px] lg:px-7">
              <HandHeart
                size={28}
                strokeWidth={1.7}
                className="shrink-0 text-terracotta md:h-7 md:w-7 lg:h-[34px] lg:w-[34px]"
              />

              <div className="min-w-0">
                <h3 className="font-display text-base leading-tight text-forest sm:text-xl md:text-base lg:text-[23px]">
                  {data.imageCard.title}
                </h3>

                <p className="mt-1 text-[10px] text-muted-ink sm:text-xs">{data.imageCard.description}</p>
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
            <div className="mb-4 flex items-center gap-3 md:mb-4 lg:mb-6">
              <span className="h-px w-7 shrink-0 bg-gold" />

              <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-forest md:text-[9px] lg:text-[11px]">
                {data.eyebrow}
              </span>
            </div>

            {/* Heading */}
            <h2 className="font-display text-3xl leading-[1.12] text-forest sm:text-4xl md:text-[34px] lg:text-[48px]">
              {data.title}
            </h2>

            {/* Description */}
            <p className="mt-4 text-sm leading-7 text-muted-ink md:mt-4 md:text-xs md:leading-6 lg:mt-6 lg:text-[17px] lg:leading-8">
              {data.description}
            </p>

            {/* Mission and Vision */}
            <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 md:mt-5 md:gap-4 lg:mt-9 lg:gap-9">
              {data.points.map((item) => (
                <div key={item.title}>
                  <h3 className="font-display text-xl text-forest md:text-lg lg:text-[23px]">{item.title}</h3>

                  <p className="mt-2 text-sm leading-5 text-muted-ink md:mt-2 md:text-[11px] lg:mt-3 lg:text-sm">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>

            {/* Supporting Text */}
            <div className="mt-6 flex items-center gap-2 text-forest md:mt-5 lg:mt-8 lg:gap-3">
              <CircleCheck size={18} strokeWidth={1.8} className="shrink-0" />

              <p className="text-xs font-semibold leading-5 md:text-[10px] lg:text-sm">{data.highlight}</p>
            </div>

            {/* Button */}
            {data.button && (
              <Link
                to={data.button.href}
                className="mt-6 inline-flex items-center gap-3 rounded-lg border border-line bg-[#fafaf6] px-4 py-2.5 text-xs font-medium text-ink shadow-sm transition-all duration-300 hover:bg-white hover:shadow-md md:mt-5 md:px-4 md:py-2.5 md:text-xs lg:mt-7 lg:px-5 lg:py-3 lg:text-sm"
              >
                {data.button.label}

                <ArrowUpRight size={17} strokeWidth={1.8} />
              </Link>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default PurposeSection
