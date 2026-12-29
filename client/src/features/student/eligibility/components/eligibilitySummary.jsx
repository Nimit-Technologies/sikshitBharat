import { Button, SmallText } from '@/shared/components/common'
import { Panel } from '@/features/student/components/common'
import { summariseAnswers } from '@/features/student/lib/eligibility'

const EligibilitySummary = ({ title, answers, note }) => (
  <Panel
    title={title}
    tone="muted"
    aside={
      <Button to="/student/eligibility" variant="link" className="font-normal">
        Change
      </Button>
    }
  >
    <p className="text-sm leading-normal">{summariseAnswers(answers)}</p>
    {note && <SmallText>{note}</SmallText>}
  </Panel>
)

export default EligibilitySummary
