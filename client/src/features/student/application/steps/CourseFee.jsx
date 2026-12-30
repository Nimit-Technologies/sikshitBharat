import { useNavigate } from 'react-router-dom'
import FeeNeed from '@/features/student/application/components/feeNeed'
import InstitutePicker from '@/features/student/application/components/institutePicker'
import { findBatch } from '@/features/student/application/lib/application'
import { Button, ErrorNotice, Notice, ScreenCard, SmallText } from '@/shared/components/common'
import { Badge, Panel, PanelRow, SectionHeading } from '@/features/student/components/common'
import { PillGroup } from '@/features/student/components/form'
import { useGetInstitutesQuery, useSaveCourseFeeMutation } from '@/features/student/api'
import { cuetSubjects } from '@/features/student/data/options'
import useFormValues from '@/features/student/hooks/useFormValues'
import useStudent from '@/features/student/hooks/useStudent'
import { toNumber } from '@/features/student/lib/format'
import { fromCourseFee } from '@/features/student/lib/mappers'
import { getPathAfterSaving } from '@/features/student/lib/paths'

const CourseFee = () => {
  const navigate = useNavigate()
  const { application, eligibility, school, courseFee, status } = useStudent()
  const { values, setValue, choiceField } = useFormValues(courseFee)
  const [saveCourseFee] = useSaveCourseFeeMutation()
  const { exam, state } = eligibility
  const { data: institutes = [], isLoading, error } = useGetInstitutesQuery({ exam, state })

  // Empty when nothing is chosen, or when the choice no longer fits the exam or state.
  const { institute, batch } = findBatch(institutes, values.batchId)
  const minimum = application.rules?.minClass10Pct
  const isBelowMinimum = minimum !== undefined && Number(school.class10) < minimum

  const getBlockedReason = () => {
    if (exam === 'CUET' && values.cuetSubjects.length === 0) return 'Choose your CUET subjects.'
    // The search can hide the institute, and with it the required fields.
    if (!batch) return 'Choose a course and a batch.'
    const isMissingProof = values.costs.some(({ amount, proof }) => toNumber(amount) > 0 && !proof)
    return isMissingProof ? 'Upload a proof for each cost you added.' : ''
  }

  // Each course has its own batches.
  const handleCourseChange = (courseId) => {
    setValue('courseId', courseId)
    setValue('batchId', '')
  }

  const handleSubmit = async () => {
    await saveCourseFee(fromCourseFee(values)).unwrap()
    navigate(getPathAfterSaving(status, '/student/documents'))
  }

  const getExamDetail = () => {
    if (isBelowMinimum) return `${exam} needs ${minimum}% or more in Class 10.`
    const marks = `From your eligibility check. Your Class 10 marks (${school.class10}%)`
    return minimum === undefined ? `${marks}.` : `${marks} meet the ${exam} rule (${minimum}% or more).`
  }

  return (
    <ScreenCard
      title="Your coaching and fee"
      description="Pick your course. The fee fills in from the institute’s fee list, so you don’t have to know it."
      onSubmit={handleSubmit}
      blockedReason={getBlockedReason()}
      actions={
        <>
          <Button to="/student/request-institute" variant="outline">
            Request an institute
          </Button>
          <Button to="/student/school" variant="text">
            Back
          </Button>
          <Button type="submit" disabled={institutes.length === 0}>
            Save and continue
          </Button>
        </>
      }
    >
      <SectionHeading number={1}>Exam</SectionHeading>

      <PanelRow title={`Target exam: ${exam}`} detail={getExamDetail()}>
        {/* After submitting, the exam changes only through a switch request. */}
        {status === 'DRAFT' && (
          <Button to="/student/edit-answers" state={{ returnPath: '/student/course-fee' }} variant="link">
            Change
          </Button>
        )}
      </PanelRow>

      <Panel title="CUET only" tone="dashed" aside={<Badge>Shown when CUET is picked</Badge>}>
        <PillGroup
          multiple
          label="Your CUET subjects"
          options={cuetSubjects}
          {...choiceField('cuetSubjects')}
          hint="These become your monthly subject scores. List set by admin."
        />
      </Panel>

      <SectionHeading number={2}>Institute, course and batch</SectionHeading>

      {values.requestedInstitute && (
        <Notice>
          You requested {values.requestedInstitute}. Saving an approved institute here replaces that request.
        </Notice>
      )}

      <ErrorNotice error={error} />
      {isLoading ? (
        <SmallText>Loading institutes…</SmallText>
      ) : (
        <InstitutePicker
          institutes={institutes}
          exam={exam}
          state={state}
          courseId={values.courseId}
          batchId={values.batchId}
          onCourseChange={handleCourseChange}
          onBatchChange={(value) => setValue('batchId', value)}
        />
      )}

      {institutes.length > 0 && (
        <>
          <SectionHeading number={3}>Fee need</SectionHeading>

          <FeeNeed
            instituteName={institute?.name}
            batch={batch}
            costs={values.costs}
            deductions={values.deductions}
            onCostsChange={(value) => setValue('costs', value)}
            onDeductionsChange={(value) => setValue('deductions', value)}
          />
        </>
      )}
    </ScreenCard>
  )
}

export default CourseFee
