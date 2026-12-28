const ProgressBar = ({ label, value, max }) => (
  <div
    role="progressbar"
    aria-label={label}
    aria-valuenow={value}
    aria-valuemin={0}
    aria-valuemax={max}
    className="h-2 overflow-hidden rounded-full bg-student-line"
  >
    <div className="h-full bg-student-blue" style={{ width: `${Math.round((value / max) * 100)}%` }} />
  </div>
)

export default ProgressBar
