const SectionHeading = ({ number, children }) => (
  <div className="flex items-center gap-2.5 pt-1">
    <span
      aria-hidden="true"
      className="inline-flex size-6 items-center justify-center rounded-full bg-student-tint text-[13px] font-bold text-student-navy"
    >
      {number}
    </span>

    <h2 className="text-base font-bold text-student-ink">{children}</h2>
  </div>
)

export default SectionHeading
