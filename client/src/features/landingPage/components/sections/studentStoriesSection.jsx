import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { GraduationCap, ShieldCheck, ArrowUpRight } from 'lucide-react'
import Container from '@/shared/components/common/container'
import SectionIntro from '@/features/landingPage/components/sectionIntro'
import { reveal } from '@/shared/lib/motion'

const StudentStoriesSection = ({ data }) => {
  return (
    <section id={data.id} className="w-full bg-white py-16 sm:py-20 lg:py-24 overflow-hidden">
      <Container>
        {/* Section Header */}
        <motion.div
          {...reveal({ y: 25 })}
          className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-7"
        >
          {/* Heading Content */}
          <div className="flex-1">
            <SectionIntro data={data} />
          </div>

          {/* Eligibility Button */}
          {data.button && (
            <Link
              to={data.button.href}
              className="inline-flex items-center justify-center gap-3 self-start lg:self-auto shrink-0 px-5 py-3 rounded-lg border border-line bg-ivory text-ink text-sm sm:text-base font-medium shadow-sm hover:bg-sage transition-all duration-300"
            >
              {data.button.label}
              <ArrowUpRight size={19} strokeWidth={1.8} />
            </Link>
          )}
        </motion.div>

        {/* Top Divider */}
        <div className="w-full h-px bg-line mt-12 lg:mt-14" />

        {/* Empty State */}
        <motion.div
          {...reveal({ y: 25 }, { duration: 0.7 })}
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
      </Container>
    </section>
  )
}

export default StudentStoriesSection
