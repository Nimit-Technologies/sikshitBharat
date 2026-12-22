import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowUpRight, Heart, ShieldCheck, GraduationCap } from 'lucide-react'

const HeroSection = ({ data }) => {
  return (
    <section className="relative w-full overflow-hidden bg-ivory lg:min-h-[760px] lg:flex lg:items-center">
      {/* Desktop Background Image */}
      <div className="absolute inset-0 hidden lg:block">
        <img
          src={data.image}
          alt="Students studying together in a classroom"
          className="w-full h-full object-cover object-center"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-ivory via-ivory/95 to-ivory/0" />
        <div className="absolute inset-0 bg-gradient-to-t from-ivory/10 to-transparent" />
      </div>

      {/* Main Content */}
      <div className="relative z-10 w-full max-w-[1500px] mx-auto px-[18px] pt-8 pb-5 sm:pt-12 sm:pb-8 lg:py-24">
        <div className="max-w-[660px]">
          {/* Eyebrow */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-3 mb-6 lg:mb-8"
          >
            <span className="w-7 h-px bg-gold shrink-0" />

            <span className="text-[10px] sm:text-[11px] font-bold tracking-[0.22em] uppercase text-forest">
              {data.eyebrow}
            </span>
          </motion.div>

          {/* Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-display text-[36px] sm:text-5xl lg:text-[66px] leading-[1.08] lg:leading-[1.1] tracking-tight text-forest"
          >
            {data.title}
            <span className="text-terracotta"> {data.highlight}</span>
          </motion.h1>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-5 lg:mt-7 max-w-[510px] text-[15px] sm:text-base leading-[1.85] text-muted-ink"
          >
            {data.description}
          </motion.p>

          {/* Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="flex items-center gap-3 mt-6 lg:mt-8"
          >
            <Link
              to={data.primaryButton.href}
              className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-3 sm:px-7 py-3.5 sm:py-4 rounded-lg bg-forest text-white text-[11px] sm:text-sm font-semibold shadow-sm hover:bg-forest-dark transition-all duration-300 whitespace-nowrap"
            >
              {data.primaryButton.label}
              <ArrowUpRight size={16} className="shrink-0 sm:w-[18px] sm:h-[18px]" />
            </Link>

            <Link
              to={data.secondaryButton.href}
              className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-3 sm:px-7 py-3.5 sm:py-4 rounded-lg bg-white/80 border border-line text-ink text-[11px] sm:text-sm font-semibold shadow-sm hover:bg-white transition-all duration-300 whitespace-nowrap"
            >
              {data.secondaryButton.label}
              <Heart size={16} className="shrink-0 sm:w-[18px] sm:h-[18px]" strokeWidth={1.8} />
            </Link>
          </motion.div>

          {/* Desktop Trust Points */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="hidden lg:flex flex-wrap items-center gap-x-4 gap-y-3 mt-8 text-xs text-muted-ink"
          >
            <span className="flex items-center gap-2">
              <ShieldCheck size={16} className="text-forest" />
              {data.trustPoints[0]}
            </span>

            <span className="text-gold">•</span>
            <span>{data.trustPoints[1]}</span>

            <span className="text-gold">•</span>
            <span>{data.trustPoints[2]}</span>
          </motion.div>
        </div>
      </div>

      {/* Mobile Trust Points */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.7, delay: 0.5 }}
        className="relative z-10 flex items-center flex-wrap gap-x-2 gap-y-2 px-5 pb-4 text-[10px] sm:text-xs text-muted-ink lg:hidden"
      >
        <span className="flex items-center gap-1.5">
          <ShieldCheck size={15} className="text-forest shrink-0" />
          {data.trustPoints[0]}
        </span>

        <span className="text-gold">•</span>
        <span>{data.trustPoints[1]}</span>

        <span className="text-gold">•</span>
        <span>{data.trustPoints[2]}</span>
      </motion.div>

      {/* Mobile Image */}
      <div className="relative w-full h-[320px] sm:h-[400px] lg:hidden">
        <img
          src={data.image}
          alt="Students studying together in a classroom"
          className="w-full h-full object-cover object-center"
        />

        {/* Mobile Floating Card */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="absolute bottom-3 right-3 z-20 flex items-center gap-2.5 rounded-xl bg-white px-3 py-2.5 shadow-lg w-[235px] max-w-[calc(100%-24px)]"
        >
          <div className="w-10 h-10 rounded-lg bg-sage flex items-center justify-center shrink-0">
            <GraduationCap size={22} className="text-forest" />
          </div>

          <div className="min-w-0">
            <p className="text-[10px] text-muted-ink leading-4">{data.floatingCard.subtitle}</p>

            <p className="font-display text-sm text-forest mt-0.5 leading-5">{data.floatingCard.title}</p>

            <p className="text-[9px] font-semibold text-forest mt-0.5">{data.floatingCard.exams}</p>
          </div>
        </motion.div>
      </div>

      {/* Desktop Floating Card */}
      <motion.div
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.5 }}
        className="absolute bottom-8 right-[7%] z-10 hidden lg:flex items-center gap-4 rounded-xl bg-white px-6 py-5 shadow-lg"
      >
        <div className="w-14 h-14 rounded-lg bg-sage flex items-center justify-center">
          <GraduationCap size={30} className="text-forest" />
        </div>

        <div>
          <p className="text-xs text-muted-ink">{data.floatingCard.subtitle}</p>

          <p className="font-display text-lg text-forest mt-1">{data.floatingCard.title}</p>

          <p className="text-xs font-semibold text-forest mt-1">{data.floatingCard.exams}</p>
        </div>
      </motion.div>
    </section>
  )
}

export default HeroSection
