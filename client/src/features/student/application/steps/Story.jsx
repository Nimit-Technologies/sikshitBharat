import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { Button, ScreenCard } from '@/shared/components/common'
import { Badge, Panel, PanelRow } from '@/features/student/components/common'
import { FormTextarea } from '@/features/student/components/form'
import { institute } from '@/features/student/data/sampleStudent'
import { getCourse, getMarksBand, isPhotoShown } from '@/features/student/application/lib/application'
import { getPublicName } from '@/features/student/lib/format'
import useStudent from '@/features/student/hooks/useStudent'
import { completeStep, saveSection } from '@/features/student/slice'

const MIN_LENGTH = 100
const MAX_LENGTH = 500

const Story = () => {
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const { eligibility, consent, about, courseFee, story } = useStudent()
  const [text, setText] = useState(story.text)

  const length = text.trim().length
  const hasPhoto = isPhotoShown(consent)
  const course = getCourse(courseFee.courseId)
  const courseLabel =
    courseFee.requestedInstitute || (course && `${institute.name} · ${eligibility.exam} ${course.name}`)

  const handleSubmit = () => {
    dispatch(saveSection({ section: 'story', values: { text: text.trim() } }))
    dispatch(completeStep(6))
    navigate('/student/review')
  }

  return (
    <ScreenCard
      title="Tell sponsors your story"
      description="Your goal, your family, why this course."
      onSubmit={handleSubmit}
      actions={
        <>
          <Button to="/student/documents" variant="text">
            Back
          </Button>
          <Button type="submit" disabled={length < MIN_LENGTH}>
            Save and continue
          </Button>
        </>
      }
    >
      <FormTextarea
        name="story"
        label="Your story"
        maxLength={MAX_LENGTH}
        value={text}
        onChange={(event) => setText(event.target.value)}
        hint={`${length} / ${MAX_LENGTH} · at least ${MIN_LENGTH} characters. Don’t include phone numbers, your address or your full name. Our team reviews it before sponsors see it.`}
      />

      <PanelRow
        title="Show my photo to sponsors"
        detail="Your guardian chose this in step 1. To change it, your guardian must approve again."
      >
        <Badge tone={hasPhoto ? 'success' : 'neutral'}>{hasPhoto ? 'Yes' : 'No'}</Badge>
      </PanelRow>

      <Panel title="Sponsors will see" tone="muted">
        <div className="flex items-start gap-3.5">
          {hasPhoto && <div aria-hidden="true" className="size-[52px] shrink-0 rounded-full bg-slate-300" />}

          <div className="flex flex-col gap-1 text-sm leading-[1.45]">
            <div className="font-bold">{getPublicName(about)}</div>
            <div>
              {eligibility.studentClass} · {[about.district, eligibility.state].filter(Boolean).join(', ')}
            </div>
            <div>{[eligibility.exam, courseLabel].filter(Boolean).join(' · ')}</div>
            <div>
              Class 10: {getMarksBand(eligibility.class10)} · Family income: {eligibility.income}
            </div>
            <div className="text-student-muted">Need and amount left appear after verification.</div>
          </div>
        </div>
      </Panel>
    </ScreenCard>
  )
}

export default Story
