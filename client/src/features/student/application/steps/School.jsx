import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { Button, ScreenCard, SmallText } from '@/shared/components/common'
import { Badge, Panel, SectionHeading } from '@/features/student/components/common'
import { FormInput } from '@/shared/components/form'
import { FieldGrid, FormSelect, PillGroup } from '@/features/student/components/form'
import {
  boards,
  districts,
  mediums,
  percentageProps,
  schoolBoards,
  schoolTypes,
  states,
} from '@/features/student/data/options'
import useFormValues from '@/features/student/hooks/useFormValues'
import { completeStep, saveSection, selectStudent } from '@/features/student/slice'

const School = () => {
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const { eligibility, school } = useSelector(selectStudent)
  const { values, handleChange, field, choiceField } = useFormValues({
    ...school,
    state: school.state || eligibility.state,
  })
  const isDropper = eligibility.studentClass === 'Dropper'
  const [class10, setClass10] = useState(eligibility.class10)
  // Marks typed by hand are no longer the ones DigiLocker verified.
  const isVerified = eligibility.digilocker && class10 === eligibility.class10

  // CBSE converts CGPA to a percentage by multiplying by 9.5.
  const handleCgpaChange = (event) => {
    handleChange(event)
    const cgpa = Number(event.target.value)
    if (values.class10Board === 'CBSE' && cgpa > 0 && cgpa <= 10) {
      setClass10(String(Math.round(cgpa * 95) / 10))
    }
  }

  const handleSubmit = () => {
    dispatch(saveSection({ section: 'school', values }))
    dispatch(saveSection({ section: 'eligibility', values: { class10, digilocker: isVerified } }))
    dispatch(completeStep(3))
    navigate('/student/course-fee')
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

      {isVerified && (
        <>
          <Panel
            title="Class 10 marksheet"
            tone="muted"
            aside={<Badge tone="success">Verified from DigiLocker</Badge>}
          >
            <SmallText>
              {values.class10Board} · Roll no. {values.class10Roll} · Passed {values.class10Passed} ·{' '}
              {class10}%. No need to upload this marksheet again.
            </SmallText>
          </Panel>

          <FieldGrid>
            <FormInput name="class10Board" label="Board" value={values.class10Board} readOnly />
            <FormInput
              name="class10"
              label="Percentage"
              value={class10}
              readOnly
              hint="CGPA shown on your marksheet is converted (CGPA × 9.5)."
            />
          </FieldGrid>
        </>
      )}

      <Panel title="Class 10 without DigiLocker" tone="dashed" aside={<Badge>Shown if not fetched</Badge>}>
        <FieldGrid rowGap="gap-y-3">
          <FormSelect
            {...field('class10Board')}
            id="manualBoard"
            label="Board"
            options={boards}
            placeholder="Choose…"
            required
          />
          <FormInput {...field('class10Roll')} label="Roll number" required />
          <FormInput
            id="manualPercentage"
            name="class10"
            label="Percentage"
            {...percentageProps}
            value={class10}
            onChange={(event) => setClass10(event.target.value)}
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
            options={['Mar 2025', 'Mar 2024']}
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
            options={schoolBoards}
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
            options={['Mar 2026', 'Mar 2025']}
            placeholder="Choose…"
            required={isDropper}
          />
        </FieldGrid>
      </Panel>

      <SectionHeading number={2}>School</SectionHeading>

      <FormInput {...field('name')} id="schoolName" label="School name" required />

      <FieldGrid columns={3}>
        <FormSelect {...field('state')} label="State" options={states} placeholder="Choose…" required />
        <FormSelect
          {...field('district')}
          label="District"
          options={districts}
          placeholder="Choose…"
          required
        />
        <FormInput {...field('city')} label="City / town" required />
      </FieldGrid>

      <FieldGrid>
        <FormSelect {...field('board')} label="Board" options={schoolBoards} placeholder="Choose…" required />
        <FormSelect {...field('medium')} label="Medium" options={mediums} placeholder="Choose…" required />
      </FieldGrid>

      <PillGroup label="School type" options={schoolTypes} {...choiceField('type')} />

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
