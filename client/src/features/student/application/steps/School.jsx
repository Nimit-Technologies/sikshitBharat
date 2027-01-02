import { useNavigate } from 'react-router-dom'
import { Button, ScreenCard, SmallText } from '@/shared/components/common'
import { Badge, Panel, SectionHeading } from '@/features/student/components/common'
import { FormInput } from '@/shared/components/form'
import { FieldGrid, FormSelect, PillGroup } from '@/features/student/components/form'
import {
  boardCodes,
  class10PassedIn,
  class12PassedIn,
  mediumCodes,
  percentageProps,
  schoolTypeCodes,
  states,
} from '@/features/student/data/options'
import useFormValues from '@/features/student/hooks/useFormValues'
import useStudent from '@/features/student/hooks/useStudent'
import { useSaveSchoolMutation } from '@/features/student/api'
import { fromSchool } from '@/features/student/lib/mappers'
import { getPathAfterSaving } from '@/features/student/lib/paths'

const boards = Object.keys(boardCodes)

const School = () => {
  const navigate = useNavigate()
  const { eligibility, school, status } = useStudent()
  const { values, handleChange, setValue, field, choiceField } = useFormValues(school)
  const [saveSchool] = useSaveSchoolMutation()
  const isDropper = eligibility.studentClass === 'Dropper'

  // CBSE converts CGPA to a percentage by multiplying by 9.5.
  const handleCgpaChange = (event) => {
    handleChange(event)
    const cgpa = Number(event.target.value)
    if (values.class10Board === 'CBSE' && cgpa > 0 && cgpa <= 10) {
      setValue('class10', String(Math.round(cgpa * 95) / 10))
    }
  }

  const handleSubmit = async () => {
    await saveSchool(fromSchool(values, isDropper)).unwrap()
    navigate(getPathAfterSaving(status, '/student/course-fee'))
  }

  return (
    <ScreenCard
      title="Your school and marks"
      description="Class 11 and 12: your current school. Droppers: the school where you passed Class 12."
      onSubmit={handleSubmit}
      blockedReason={values.type ? '' : 'Choose the school type.'}
      actions={
        <>
          <Button to="/student/about-you" variant="text">
            Back
          </Button>
          <Button type="submit">Save and continue</Button>
        </>
      }
    >
      <SectionHeading number={1}>Class 10 result</SectionHeading>

      <Panel title="Class 10 without DigiLocker" tone="dashed" aside={<Badge>Shown if not fetched</Badge>}>
        <FieldGrid rowGap="gap-y-3">
          <FormSelect
            {...field('class10Board')}
            id="manualBoard"
            label="Board"
            options={boards.filter((board) => board !== 'Other')}
            placeholder="Choose…"
            required
          />
          <FormInput {...field('class10Roll')} label="Roll number" required />
          <FormInput
            id="manualPercentage"
            name="class10"
            label="Percentage"
            {...percentageProps}
            value={values.class10}
            onChange={handleChange}
            hint="0–100. Filled automatically if you enter CGPA."
          />
          <FormInput
            name="class10Cgpa"
            label="CGPA (if your marksheet shows CGPA)"
            type="number"
            min="0"
            max="10"
            step="0.1"
            placeholder="e.g. 8.2"
            value={values.class10Cgpa}
            onChange={handleCgpaChange}
            hint="0–10. CBSE: CGPA × 9.5 = %. We save both."
          />
          <FormSelect
            {...field('class10Passed')}
            label="Passed in"
            options={class10PassedIn}
            placeholder="Choose…"
            required
          />
        </FieldGrid>
        <SmallText>Upload the marksheet in step 5.</SmallText>
      </Panel>

      <Panel
        title="Class 12 result"
        tone="dashed"
        aside={<Badge>Droppers only · hidden for Class 11 and 12</Badge>}
      >
        <FieldGrid rowGap="gap-y-3">
          <FormSelect
            {...field('class12Board')}
            label="Board"
            options={boards}
            placeholder="Choose…"
            required={isDropper}
          />
          <FormInput
            {...field('class12Roll')}
            label="Roll number"
            placeholder="Class 12 roll number"
            required={isDropper}
          />
          <FormInput
            {...field('class12Percentage')}
            label="Percentage"
            {...percentageProps}
            required={isDropper}
            placeholder="0–100"
          />
          <FormSelect
            {...field('class12Passed')}
            label="Passed in"
            options={class12PassedIn}
            placeholder="Choose…"
            required={isDropper}
          />
        </FieldGrid>
      </Panel>

      <SectionHeading number={2}>School</SectionHeading>

      <FormInput {...field('name')} id="schoolName" label="School name" required />

      <FieldGrid columns={3}>
        <FormSelect {...field('state')} label="State" options={states} placeholder="Choose…" required />
        <FormInput {...field('district')} label="District" required />
        <FormInput {...field('city')} label="City / town" required />
      </FieldGrid>

      <FieldGrid>
        <FormSelect {...field('board')} label="Board" options={boards} placeholder="Choose…" required />
        <FormSelect
          {...field('medium')}
          label="Medium"
          options={Object.keys(mediumCodes)}
          placeholder="Choose…"
          required
        />
      </FieldGrid>

      <PillGroup label="School type" options={Object.keys(schoolTypeCodes)} {...choiceField('type')} />

      <Panel title="More school details" tone="muted" aside={<Badge>Optional</Badge>}>
        <FieldGrid rowGap="gap-y-4">
          <FormInput {...field('affiliation')} label="Affiliation number" />
          <FormInput {...field('roll')} label="Current roll number" />
          <FormInput {...field('teacherName')} label="Teacher name" />
          <FormInput {...field('teacherPhone')} label="Teacher phone" type="tel" />
        </FieldGrid>
        <SmallText>Never shown to sponsors.</SmallText>
      </Panel>
    </ScreenCard>
  )
}

export default School
