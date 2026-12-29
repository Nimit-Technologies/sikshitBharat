import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import FeeNeed from '@/features/student/application/components/feeNeed'
import InstitutePicker from '@/features/student/application/components/institutePicker'
import { Button, Notice, ScreenCard } from '@/shared/components/common'
import { Badge, Panel, PanelRow, SectionHeading } from '@/features/student/components/common'
import { PillGroup } from '@/features/student/components/form'
import { cuetSubjects } from '@/features/student/data/options'
import useFormValues from '@/features/student/hooks/useFormValues'
import { checkEligibility, getMinimumClass10 } from '@/features/student/lib/eligibility'
import { toNumber } from '@/features/student/lib/format'
import { completeStep, saveSection, selectStudent } from '@/features/student/slice'

const CourseFee = () => {
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const { eligibility, courseFee } = useSelector(selectStudent)
  const { values, setValue, choiceField } = useFormValues(courseFee)
  const { exam, class10, state } = eligibility

  const { errors, institutes } = checkEligibility(eligibility)
  const isMissingSubjects = exam === 'CUET' && values.cuetSubjects.length === 0

  const isMissingProof = values.costs.some(({ amount, proof }) => toNumber(amount) > 0 && !proof)

  const getBlockedReason = () => {
    // The search can hide the institute, and with it the two required fields.
    if (!values.courseId || !values.batch) return 'Choose a course and a batch.'
    return isMissingProof ? 'Upload a proof for each cost you added.' : ''
  }

  const handleSubmit = () => {
    // Choosing an approved institute replaces an earlier request.
    dispatch(saveSection({ section: 'courseFee', values: { ...values, requestedInstitute: '' } }))
    dispatch(completeStep(4))
    navigate('/student/documents')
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
          <Button type="submit" disabled={institutes === 0 || isMissingSubjects}>
            Save and continue
          </Button>
        </>
      }
    >
      <SectionHeading number={1}>Exam</SectionHeading>

      <PanelRow
        title={`Target exam: ${exam}`}
        detail={
          errors.class10 ??
          `From your eligibility check. Your Class 10 marks (${class10}%) meet the ${exam} rule (${getMinimumClass10(exam)}% or more).`
        }
      >
        <Button to="/student/edit-answers" state={{ returnPath: '/student/course-fee' }} variant="link">
          Change
        </Button>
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

      <InstitutePicker
        exam={exam}
        state={state}
        courseId={values.courseId}
        batch={values.batch}
        onCourseChange={(value) => setValue('courseId', value)}
        onBatchChange={(value) => setValue('batch', value)}
      />

      {institutes > 0 && (
        <>
          <SectionHeading number={3}>Fee need</SectionHeading>

          <FeeNeed
            courseId={values.courseId}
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
