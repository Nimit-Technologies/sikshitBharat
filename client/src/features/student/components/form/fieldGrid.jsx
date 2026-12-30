const columnStyles = { 2: 'sm:grid-cols-2', 3: 'sm:grid-cols-3' }

// Rows sit as far apart as the fields around them in a card. Inside a Panel, pass a smaller `rowGap`.
const FieldGrid = ({ columns = 2, rowGap = 'gap-y-[18px]', children }) => (
  <div className={`grid grid-cols-1 gap-x-4 ${rowGap} ${columnStyles[columns]}`}>{children}</div>
)

export default FieldGrid
