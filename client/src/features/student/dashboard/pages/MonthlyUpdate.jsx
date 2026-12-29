import { useState } from 'react'
import { useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { Button, ScreenCard } from '@/shared/components/common'
import { Panel } from '@/features/student/components/common'
import { FormInput } from '@/shared/components/form'
import { FieldGrid, UploadControl } from '@/features/student/components/form'
import { examSubjects, percentageProps } from '@/features/student/data/options'
import useFormValues from '@/features/student/hooks/useFormValues'
import { selectStudent } from '@/features/student/slice'

const scoreProps = { ...percentageProps, step: '0.1' }

const MonthlyUpdate = () => {
  const navigate = useNavigate()
  const { eligibility, courseFee } = useSelector(selectStudent)
  const subjects = examSubjects[eligibility.exam] ?? courseFee.cuetSubjects
  const [report, setReport] = useState('')
  const { field } = useFormValues({
    ...Object.fromEntries(subjects.map((subject) => [subject, ''])),
    attendance: '',
    tests: '',
    averageScore: '',
    rank: '',
    remark: '',
    comment: '',
  })

  // TODO: save the draft and the update through the API.
  const handleSubmit = () => navigate('/student/progress')

  return (
    <ScreenCard
      title="Progress for April"
      description="Use the numbers from your institute’s report or app. You can edit until 7 May."
      onSubmit={handleSubmit}
      actions={
        <>
          <Button to="/student/progress" variant="text">
            Save draft
          </Button>
          <Button type="submit">Submit update</Button>
        </>
      }
    >
      <FieldGrid>
        <FormInput {...field('attendance')} label="Attendance %" hint="0–100" {...scoreProps} />
        <FormInput {...field('tests')} label="Tests taken" type="number" min="0" step="1" required />
        <FormInput {...field('averageScore')} label="Average test score %" hint="0–100" {...scoreProps} />
        <FormInput {...field('rank')} label="Rank in institute test (optional)" placeholder="e.g. 34 / 210" />
      </FieldGrid>

      {subjects.length > 0 && (
        <Panel title={`${eligibility.exam} subject scores %`}>
          <FieldGrid columns={3}>
            {subjects.map((subject) => (
              <FormInput
                key={subject}
                {...field(subject)}
                id={`score-${subject.replace(/\s/g, '-')}`}
                label={subject}
                {...scoreProps}
              />
            ))}
          </FieldGrid>
        </Panel>
      )}

      <FormInput {...field('remark')} label="Mentor’s remark, as told by your mentor (optional)" />

      <UploadControl
        label="Institute report or app screenshot (optional)"
        fileName={report}
        onSelect={(file) => setReport(file.name)}
      />

      <FormInput {...field('comment')} label="Your comment (optional)" />
    </ScreenCard>
  )
}

export default MonthlyUpdate
