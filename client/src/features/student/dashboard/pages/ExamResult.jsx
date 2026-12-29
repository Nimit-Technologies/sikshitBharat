import { useState } from 'react'
import { useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { Button, ScreenCard } from '@/shared/components/common'
import { FormInput } from '@/shared/components/form'
import { PillGroup, UploadControl } from '@/features/student/components/form'
import useFormValues from '@/features/student/hooks/useFormValues'
import { selectStudent } from '@/features/student/slice'

const yesNo = ['Yes', 'No']

const ExamResult = () => {
  const navigate = useNavigate()
  const { eligibility } = useSelector(selectStudent)
  const [scorecard, setScorecard] = useState('')
  const { values, field, choiceField } = useFormValues({
    tookExam: '',
    score: '',
    qualified: '',
    college: '',
  })

  const tookExam = values.tookExam === 'Yes'
  const needsScorecard = tookExam && values.qualified === 'Yes'

  const getBlockedReason = () => {
    if (!values.tookExam || (tookExam && !values.qualified)) return 'Answer each Yes or No question.'
    return needsScorecard && !scorecard ? 'Upload your scorecard.' : ''
  }

  // TODO: submit the result through the API.
  const handleSubmit = () => navigate('/student/progress')

  return (
    <ScreenCard
      title="Your exam result"
      description="Enter this once your result is out. You can submit it only once. To correct it later, contact support."
      onSubmit={handleSubmit}
      blockedReason={getBlockedReason()}
      actions={
        <>
          <Button to="/student/progress" variant="text">
            Result not out yet: remind me
          </Button>
          <Button type="submit">Submit result</Button>
        </>
      }
    >
      <PillGroup
        label={`Did you take ${eligibility.exam || 'your exam in'} 2027?`}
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
            fileName={scorecard}
            onSelect={(file) => setScorecard(file.name)}
          />
        </>
      )}
    </ScreenCard>
  )
}

export default ExamResult
