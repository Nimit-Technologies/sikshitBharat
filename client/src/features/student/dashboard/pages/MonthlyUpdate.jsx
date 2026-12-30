import { useNavigate, useSearchParams } from 'react-router-dom'
import { Button, ErrorNotice, ScreenCard, SmallText } from '@/shared/components/common'
import { Panel } from '@/features/student/components/common'
import { FormInput } from '@/shared/components/form'
import { FieldGrid, UploadControl } from '@/features/student/components/form'
import {
  useGetProgressQuery,
  useSaveMonthlyUpdateMutation,
  useUploadDocumentMutation,
} from '@/features/student/api'
import { percentageProps } from '@/features/student/data/options'
import useFormValues from '@/features/student/hooks/useFormValues'
import useStudent from '@/features/student/hooks/useStudent'
import { formatDay, formatMonth } from '@/features/student/lib/format'
import { fromMonthlyUpdate, toMonthlyUpdate } from '@/features/student/lib/mappers'
import { getDueDate, getMonthKey, getPendingMonths, isPastDue } from '@/features/student/lib/progress'

const scoreProps = { ...percentageProps, step: '0.1' }

const UpdateForm = ({ month, entry, subjects, exam }) => {
  const navigate = useNavigate()
  const [saveUpdate] = useSaveMonthlyUpdateMutation()
  const [saveDraft, draft] = useSaveMonthlyUpdateMutation()
  const [uploadDocument] = useUploadDocumentMutation()
  const dueDate = getDueDate(month)
  const canCorrect = isPastDue(dueDate)
    ? 'This one is late, so you can’t change it after you submit.'
    : `You can edit until ${formatDay(dueDate)}.`
  const { values, setValue, field } = useFormValues(toMonthlyUpdate(entry, subjects))

  const handleSubmit = async () => {
    await saveUpdate({ month, submit: true, ...fromMonthlyUpdate(values) }).unwrap()
    navigate('/student/progress')
  }

  const handleSaveDraft = async () => {
    const { error } = await saveDraft({ month, submit: false, ...fromMonthlyUpdate(values) })
    if (!error) navigate('/student/progress')
  }

  const handleReport = async (file) => {
    const { id } = await uploadDocument({ type: 'PROGRESS_REPORT', file }).unwrap()
    setValue('report', id)
  }

  return (
    <ScreenCard
      title={`Progress for ${formatMonth(month)}`}
      description={`Use the numbers from your institute’s report or app. ${canCorrect}`}
      onSubmit={handleSubmit}
      actions={
        <>
          {entry?.submittedAt ? (
            <Button to="/student/progress" variant="text">
              Cancel
            </Button>
          ) : (
            <Button variant="text" onClick={handleSaveDraft} disabled={draft.isLoading}>
              Save draft
            </Button>
          )}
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
        <Panel title={`${exam} subject scores %`}>
          <FieldGrid columns={3}>
            {subjects.map((subject) => (
              <FormInput
                key={subject}
                name={subject}
                id={`score-${subject.replace(/\s/g, '-')}`}
                label={subject}
                value={values.scores[subject]}
                onChange={(event) => setValue('scores', { ...values.scores, [subject]: event.target.value })}
                {...scoreProps}
              />
            ))}
          </FieldGrid>
        </Panel>
      )}

      <FormInput {...field('remark')} label="Mentor’s remark, as told by your mentor (optional)" />

      <UploadControl
        label="Institute report or app screenshot (optional)"
        fileName={values.report && 'Uploaded. Choose another file to replace it.'}
        onSelect={handleReport}
      />

      <FormInput {...field('comment')} label="Your comment (optional)" />

      <ErrorNotice error={draft.error} />
    </ScreenCard>
  )
}

// Opens the month in the address (?month=2027-04), or the oldest one still to be sent.
const MonthlyUpdate = () => {
  const [searchParams] = useSearchParams()
  const { application, eligibility, status } = useStudent()
  const { data, error } = useGetProgressQuery(undefined, { skip: status !== 'ENROLLED' })

  const month = data && (searchParams.get('month') ?? getPendingMonths(application.batch, data.entries)[0])

  if (!month) {
    const getText = () => {
      if (status !== 'ENROLLED') return 'Monthly updates start after you are funded and enrolled.'
      if (error) return ''
      return data ? 'You are up to date. There is nothing to send now.' : 'Loading…'
    }
    return (
      <ScreenCard title="Monthly update" actions={<Button to="/student/progress">Back to progress</Button>}>
        <SmallText>{getText()}</SmallText>
        <ErrorNotice error={error} />
      </ScreenCard>
    )
  }

  return (
    <UpdateForm
      key={month}
      month={month}
      entry={data.entries.find((entry) => getMonthKey(entry.month) === month)}
      subjects={data.subjects}
      exam={eligibility.exam}
    />
  )
}

export default MonthlyUpdate
