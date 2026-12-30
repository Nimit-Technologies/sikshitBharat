import { Panel } from '@/features/student/components/common'

const visibleDetails = [
  'Class, state and district',
  'Target exam, institute and course',
  'Verified fee need and the amount still unfunded',
  'Class 10 marks band (for example 70–80%) and family income band',
  'Your story',
  'Your photo, only if allowed below',
]

const SponsorVisibility = ({ publicName }) => (
  <Panel>
    <ul className="flex list-disc flex-col gap-1 pl-[18px] text-sm leading-[1.45] text-gray-800">
      <li>First name and surname initial ({publicName})</li>
      {visibleDetails.map((detail) => (
        <li key={detail}>{detail}</li>
      ))}
    </ul>

    <p className="text-[13px] leading-[1.45] text-student-muted">
      Never shown to sponsors: full name, phone, email, address, Aadhaar, income documents, school ID. Data is
      kept only as long as the law requires. Consent text v1.1.
    </p>
  </Panel>
)

export default SponsorVisibility
