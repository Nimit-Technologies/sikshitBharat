import { Badge, Panel, PanelRow } from '@/features/student/components/common'
import { applicationSteps } from '@/features/student/application/data/steps'

// Every application step with its status. `getStatus(id)` returns { tone, label } or nothing.
const StepList = ({ getStatus }) => (
  <Panel>
    {applicationSteps.map(({ id, label }) => {
      const status = getStatus(id)

      return (
        <PanelRow key={id} title={`${id} · ${label}`}>
          {status && <Badge tone={status.tone}>{status.label}</Badge>}
        </PanelRow>
      )
    })}
  </Panel>
)

export default StepList
