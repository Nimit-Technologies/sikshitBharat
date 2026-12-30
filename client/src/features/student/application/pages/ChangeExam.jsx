import { useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { Button, Notice, ScreenCard, SmallText } from '@/shared/components/common'
import { FormInput } from '@/shared/components/form'
import { FieldGrid, FormSelect, FormTextarea } from '@/features/student/components/form'
import { exams } from '@/features/student/data/options'
import { institute } from '@/features/student/data/sampleStudent'
import useFormValues from '@/features/student/hooks/useFormValues'
import { getBatchLabel, getCourse } from '@/features/student/application/lib/application'
import { selectStudent } from '@/features/student/slice'

const SEARCH_ANOTHER = 'Search another institute'

const ChangeExam = () => {
  const navigate = useNavigate()
  const { eligibility, courseFee } = useSelector(selectStudent)
  const otherExams = exams.filter((exam) => exam !== eligibility.exam)
  const instituteLabel = `${institute.name}, ${institute.city}`
  const { values, field } = useFormValues({
    exam: otherExams[0],
    institute: instituteLabel,
    courseId: institute.courses[0].id,
    reason: '',
  })

  const course = getCourse(courseFee.courseId)
  const currentCourse = [
    eligibility.exam,
    course && `${institute.name} · ${eligibility.exam} ${course.name}`,
    getBatchLabel(courseFee.batch),
  ]
    .filter(Boolean)
    .join(' · ')

  // TODO: open the institute search when SEARCH_ANOTHER is picked.
  // TODO: send the switch request through the API.
  const handleSubmit = () => navigate('/student/home', { state: { isSwitchRequested: true } })

  return (
    <ScreenCard
      title="Change your target exam"
      onSubmit={handleSubmit}
      actions={
        <>
          <Button to="/student/home" variant="text">
            Cancel
          </Button>
          <Button type="submit" disabled={values.institute === SEARCH_ANOTHER}>
            Send switch request
          </Button>
        </>
      }
    >
      <Notice tone="warning">
        You can switch <strong>once</strong>, before any fee is paid to your institute. A verifier or admin
        must approve. After that, this option closes for the year.
      </Notice>

      <FormInput name="current" label="Current exam and course" value={currentCourse} readOnly />

      <FormSelect {...field('exam')} label="New exam" options={otherExams} />

      <FieldGrid>
        <FormSelect {...field('institute')} label="Institute" options={[instituteLabel, SEARCH_ANOTHER]} />
        <FormSelect
          {...field('courseId')}
          label="Course and batch"
          options={institute.courses.map(({ id, nextBatch }) => ({
            value: id,
            label: `${values.exam} ${nextBatch}`,
          }))}
        />
      </FieldGrid>

      <FormTextarea {...field('reason')} label="Reason" required />

      <SmallText>
        Your fee need will be checked again and the change goes to your verifier. You’ll see “Switch
        requested” on your home page until it’s decided.
      </SmallText>
    </ScreenCard>
  )
}

export default ChangeExam
