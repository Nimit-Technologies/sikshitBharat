const tones = {
  plain: 'border-student-line bg-white',
  muted: 'border-student-line bg-student-readonly',
  dashed: 'border-dashed border-gray-400 bg-[#fafafa]',
}

// Bordered group inside a card, with an optional title and something on its right.
const Panel = ({ title, aside, tone = 'plain', children }) => (
  <div className={`flex min-w-0 flex-col gap-3 rounded-[10px] border px-4 py-3.5 ${tones[tone]}`}>
    {title && (
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-[15px] font-semibold text-student-ink">{title}</h2>
        {aside}
      </div>
    )}

    {children}
  </div>
)

export default Panel
