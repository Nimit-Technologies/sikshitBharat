import { motion } from 'framer-motion'
import { GraduationCap, ShieldCheck, ArrowUpRight } from 'lucide-react'

const StudentStoriesSection = ({ data }) => {
  return (
    <section id={data.id} className="w-full bg-white py-16 sm:py-20 lg:py-24 overflow-hidden">
      <div className="max-w-[1500px] mx-auto px-[18px] lg:px-0">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-7"
        >
          {/* Heading Content */}
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-6">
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
          </div>

          {/* Eligibility Button */}
          {data.button && (
            <a
              href={data.button.href}
              className="inline-flex items-center justify-center gap-3 self-start lg:self-auto shrink-0 px-5 py-3 rounded-lg border border-line bg-ivory text-ink text-sm sm:text-base font-medium shadow-sm hover:bg-sage transition-all duration-300"
            >
              {data.button.label}
              <ArrowUpRight size={19} strokeWidth={1.8} />
            </a>
          )}
        </motion.div>

        {/* Top Divider */}
        <div className="w-full h-px bg-line mt-12 lg:mt-14" />

        {/* Empty State */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="min-h-[310px] sm:min-h-[330px] flex flex-col items-center justify-center text-center px-4 py-12"
        >
          {/* Graduation Icon */}
          <div className="w-14 h-14 rounded-lg bg-sage flex items-center justify-center text-forest">
            <GraduationCap size={29} strokeWidth={1.8} />
          </div>

          {/* Empty State Heading */}
          <h3 className="font-display text-2xl sm:text-[29px] leading-tight text-forest mt-6">
            {data.emptyState.title}
          </h3>

          {/* Empty State Description */}
          <p className="max-w-[620px] mt-4 text-sm sm:text-base leading-7 text-muted-ink">
            {data.emptyState.description}
          </p>

          {/* Privacy Message */}
          <div className="flex items-center justify-center gap-2 mt-6">
            <ShieldCheck size={17} strokeWidth={1.8} className="text-muted-ink shrink-0" />

            <span className="text-xs sm:text-[13px] text-muted-ink">{data.emptyState.privacyMessage}</span>
          </div>
        </motion.div>

        {/* Bottom Divider */}
        <div className="w-full h-px bg-line" />
      </div>
    </section>
  )
}

export default StudentStoriesSection
