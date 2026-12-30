import StudentOverview from '@/features/admin/components/student/overView/StudentOverview'
import { pendingWorkCards, statusCounts } from '@/features/admin/data/student/dummyOverview'

// Admin: first screen after login (index route of /admin-dashboard).
const Overview = () => {
  return (
    <section className="space-y-5 px-4 pb-6 sm:px-6 lg:px-8">
      <StudentOverview statusCounts={statusCounts} cards={pendingWorkCards} />
    </section>
  )
}

export default Overview
