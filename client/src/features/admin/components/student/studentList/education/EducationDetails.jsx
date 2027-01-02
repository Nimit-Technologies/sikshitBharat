// Education tab: the whole design, self-contained and view only. It does no data
// fetching; the page passes everything in as props.
//
// Props:
//   title      heading, e.g. "Tab 4 · Education"
//   school     { name, address, board, medium, type, affiliationNumber, currentClass,
//                currentRollNumber, teacherName, teacherPhone }
//   class10    { rollNumber, percentage, passedOn: 'YYYY-MM' }
//   class12    { percentage, rollNumber, passedOn: 'YYYY-MM' } | null   (droppers only)

const EMPTY = '—'

// '2024-05' → '05/2024'
function formatMonth(yearMonth) {
  if (!yearMonth) return EMPTY
  const [y, m] = yearMonth.split('-')
  return `${m}/${y}`
}

// 87.4 → '87.4%'
function formatPercent(value) {
  return value == null || value === '' ? EMPTY : `${value}%`
}

const Field = ({ label, value }) => (
  <div className="min-w-0">
    <p className="mb-1 text-[11px] font-medium tracking-wide text-muted-foreground uppercase">{label}</p>
    <div className="min-h-8 rounded-md border border-border bg-muted/40 px-2.5 py-1.5 text-sm break-words">
      {value || EMPTY}
    </div>
  </div>
)

const Section = ({ title, fields }) => (
  <section>
    <h3 className="mb-2 text-sm font-semibold">{title}</h3>
    <div className="grid grid-cols-1 gap-x-4 gap-y-3 sm:grid-cols-2 lg:grid-cols-3">
      {fields.map(([label, value]) => (
        <Field key={label} label={label} value={value} />
      ))}
    </div>
  </section>
)

const EducationDetails = ({ title = 'Education', school = {}, class10 = {}, class12 }) => {
  const c12 = class12 ?? {}

  const schoolFields = [
    ['School name', school.name],
    ['School address', school.address],
    ['School board', school.board],
    ['School medium', school.medium],
    ['School type', school.type],
    ['School affiliation number', school.affiliationNumber],
    ['Current class', school.currentClass],
    ['Current roll number', school.currentRollNumber],
    ['School teacher name', school.teacherName],
    ['School teacher phone', school.teacherPhone],
  ]

  const class10Fields = [
    ['Class 10 roll number', class10.rollNumber],
    ['Class 10 percentage', formatPercent(class10.percentage)],
    ['Class 10 passing year and month', formatMonth(class10.passedOn)],
  ]

  const class12Fields = [
    ['Class 12 percentage', formatPercent(c12.percentage)],
    ['Class 12 roll number', c12.rollNumber],
    ['Class 12 passing year and month', formatMonth(c12.passedOn)],
  ]

  return (
    <div>
      <h2 className="mb-3 font-semibold">{title}</h2>

      <div className="space-y-5">
        <Section title="School" fields={schoolFields} />
        <Section title="Class 10" fields={class10Fields} />
        <Section title="Class 12 (droppers only)" fields={class12Fields} />
      </div>
    </div>
  )
}

export default EducationDetails
