import { useNavigate } from 'react-router-dom'
import { Button, ScreenCard, SmallText } from '@/shared/components/common'
import { FormInput } from '@/shared/components/form'
import { PillGroup, UploadControl } from '@/features/student/components/form'
import useFormValues from '@/features/student/hooks/useFormValues'
import useStudent from '@/features/student/hooks/useStudent'
import { useSaveExamResultMutation, useUploadDocumentMutation } from '@/features/student/api'
import { formatDate } from '@/features/student/lib/format'
import { fromExamResult } from '@/features/student/lib/mappers'

const yesNo = ['Yes', 'No']

const ExamResult = () => {
  const navigate = useNavigate()
  const { application, eligibility, status } = useStudent()
  const [uploadDocument] = useUploadDocumentMutation()
  const [saveExamResult] = useSaveExamResultMutation()
  const scorecard = application?.documents.find(({ type }) => type === 'SCORECARD')
  const { values, field, choiceField } = useFormValues({
    tookExam: '',
    score: '',
    qualified: '',
    college: '',
  })

  // Entered once, after the course.
  const isCourseOver = status === 'ENROLLED' && new Date(application.batch.endDate) <= new Date()
  if (!isCourseOver) {
    const getText = () => {
      if (status === 'COMPLETED') return 'You have already sent your result.'
      if (status !== 'ENROLLED') return 'This opens after you are enrolled and your course is over.'
      return `This opens when your course ends, on ${formatDate(application.batch.endDate)}.`
    }
    return (
      <ScreenCard title="Your exam result" actions={<Button to="/student/progress">Back to progress</Button>}>
        <SmallText>{getText()}</SmallText>
      </ScreenCard>
    )
  }

  const tookExam = values.tookExam === 'Yes'
  const needsScorecard = tookExam && values.qualified === 'Yes'

  const getBlockedReason = () => {
    if (!values.tookExam || (tookExam && !values.qualified)) return 'Answer each Yes or No question.'
    return needsScorecard && !scorecard ? 'Upload your scorecard.' : ''
  }

  const handleSubmit = async () => {
    await saveExamResult(fromExamResult(values, scorecard?.id)).unwrap()
    navigate('/student/progress')
  }

  return (
    <ScreenCard
      title="Your exam result"
      description="Enter this once your result is out. You can submit it only once. To correct it later, contact support."
      onSubmit={handleSubmit}
      blockedReason={getBlockedReason()}
      actions={
        <>
          <Button to="/student/progress" variant="text">
            Result not out yet
          </Button>
          <Button type="submit">Submit result</Button>
        </>
      }
    >
      <PillGroup
        label={`Did you take ${eligibility.exam} ${application.examYear}?`}
        options={yesNo}
        {...choiceField('tookExam')}
        hint="Exam and year come from your application."
      />

      {tookExam && (
        <>
          <FormInput {...field('score')} label="Score / rank" placeholder="e.g. 612 / AIR 18,420" required />

          <PillGroup label="Qualified?" options={yesNo} {...choiceField('qualified')} />

          <FormInput {...field('college')} label="College admitted (optional)" />

          <UploadControl
            label="Upload scorecard"
            description="Required when you qualified · PDF, JPG or PNG · up to 5 MB"
            fileName={scorecard && 'Uploaded. Choose another file to replace it.'}
            onSelect={(file) => uploadDocument({ type: 'SCORECARD', file }).unwrap()}
          />
        </>
      )}
    </ScreenCard>
  )
}

export default ExamResult
