import { useNavigate } from 'react-router-dom'
import { Button, ErrorNotice, Notice, ScreenCard, SmallText } from '@/shared/components/common'
import { FormInput } from '@/shared/components/form'
import { FieldGrid, FormSelect, FormTextarea } from '@/features/student/components/form'
import { useGetInstitutesQuery, useRequestExamSwitchMutation } from '@/features/student/api'
import { exams } from '@/features/student/data/options'
import useFormValues from '@/features/student/hooks/useFormValues'
import useStudent from '@/features/student/hooks/useStudent'
import {
  getBatchDetails,
  getBatchLabel,
  getCourseLabel,
} from '@/features/student/application/lib/application'

const ChangeExam = () => {
  const navigate = useNavigate()
  const { application, eligibility, isSubmitted } = useStudent()
  const [requestExamSwitch] = useRequestExamSwitchMutation()
  const otherExams = exams.filter((exam) => exam !== eligibility.exam)
  const { values, setValue, field } = useFormValues({
    exam: otherExams[0],
    instituteId: '',
    batchId: '',
    reason: '',
  })
  const {
    data: institutes = [],
    isFetching,
    error,
  } = useGetInstitutesQuery({ exam: values.exam, state: eligibility.state }, { skip: !isSubmitted })

  if (!isSubmitted) {
    return (
      <ScreenCard
        title="Change your target exam"
        description="You haven’t submitted your application yet, so you can simply change your answers."
        actions={
          <Button to="/student/edit-answers" state={{ returnPath: '/student/home' }}>
            Change my answers
          </Button>
        }
      />
    )
  }

  const institute = institutes.find(({ id }) => id === values.instituteId)
  const batches = (institute?.courses ?? []).flatMap((course) =>
    course.batches.map((batch) => ({
      value: batch.id,
      label: `${course.exam} ${course.name} · ${getBatchDetails(batch)}`,
    })),
  )
  const currentCourse = application.batch
    ? `${getCourseLabel(application.batch)} · ${getBatchLabel(application.batch)}`
    : eligibility.exam

  // Each choice depends on the one before it.
  const handleExamChange = (event) => {
    setValue('exam', event.target.value)
    setValue('instituteId', '')
    setValue('batchId', '')
  }
  const handleInstituteChange = (event) => {
    setValue('instituteId', event.target.value)
    setValue('batchId', '')
  }

  const handleSubmit = async () => {
    await requestExamSwitch({ batchId: values.batchId, reason: values.reason }).unwrap()
    navigate('/student/home')
  }

  return (
    <ScreenCard
      title="Change your target exam"
      onSubmit={handleSubmit}
      actions={
        <>
          <Button to="/student/home" variant="text">
            Cancel
          </Button>
          <Button type="submit">Send switch request</Button>
        </>
      }
    >
      <Notice tone="warning">
        You can switch <strong>once</strong>, before any fee is paid to your institute. A verifier or admin
        must approve. After that, this option closes for the year.
      </Notice>

      <FormInput name="current" label="Current exam and course" value={currentCourse} readOnly />

      <FormSelect {...field('exam')} onChange={handleExamChange} label="New exam" options={otherExams} />

      <FieldGrid>
        <FormSelect
          {...field('instituteId')}
          onChange={handleInstituteChange}
          label="Institute"
          placeholder={isFetching ? 'Loading…' : 'Choose…'}
          options={institutes.map(({ id, name, address }) => ({
            value: id,
            label: `${name}, ${address.city}`,
          }))}
          hint={
            !isFetching && !error && institutes.length === 0
              ? `No approved ${values.exam} institute in ${eligibility.state} yet.`
              : undefined
          }
          required
        />
        <FormSelect
          {...field('batchId')}
          label="Course and batch"
          placeholder="Choose…"
          options={batches}
          required
        />
      </FieldGrid>
      <ErrorNotice error={error} />

      <FormTextarea {...field('reason')} label="Reason" maxLength={500} required />

      <SmallText>
        Your fee need will be checked again and the change goes to your verifier. You’ll see “Switch
        requested” on your home page until it’s decided.
      </SmallText>
    </ScreenCard>
  )
}

export default ChangeExam
