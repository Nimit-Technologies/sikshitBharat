import Card from '@/features/admin/components/card/Card'

// Admin overview, built only from the shared Card:
//   statusCounts: [{ label, value }]   one small Card each, inside the "Students by status" Card
//   cards: [Card props]                 one Card each in the row below
const StudentOverview = ({ statusCounts = [], cards = [] }) => {
  return (
    <div className="space-y-5">
      <Card
        title="Students by status"
        action={{ label: 'Open list', to: '/admin-dashboard/students' }}
        description="Count in each status"
      >
        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-5">
          {statusCounts.map((item) => (
            <Card key={item.label} size="sm" stats={[item]} />
          ))}
        </div>
      </Card>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {cards.map((card) => (
          <Card key={card.title} {...card} size="sm" className="h-full" />
        ))}
      </div>
    </div>
  )
}

export default StudentOverview
