import { Button, Notice, ScreenCard } from '@/shared/components/common'
import { PanelRow } from '@/features/student/components/common'

const NotApproved = () => (
  <ScreenCard
    title="Your application was not approved"
    description="Decided on 14 Jan 2027 after verification."
    actions={<Button to="/student/review">View my application</Button>}
  >
    <Notice tone="danger">
      <strong>Reason:</strong> The family income on your certificate (₹3,40,000) is above the ₹3 lakh limit.
    </Notice>

    <p className="text-sm leading-normal text-student-muted">
      You can apply again next academic year if your situation changes. Your documents are kept as the law
      requires and are not shown to anyone else.
    </p>

    <PanelRow title="Think this is a mistake?" detail="Reply within 15 days with the right document.">
      {/* TODO: link the support page. */}
      <Button variant="link" className="disabled:opacity-100" disabled>
        Contact support
      </Button>
    </PanelRow>
  </ScreenCard>
)

export default NotApproved
