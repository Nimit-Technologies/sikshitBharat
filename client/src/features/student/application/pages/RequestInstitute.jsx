import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { Button, Notice, ScreenCard } from '@/shared/components/common'
import { FormInput } from '@/shared/components/form'
import { FieldGrid, FormSelect, UploadControl } from '@/features/student/components/form'
import { districts } from '@/features/student/data/options'
import { amountProps } from '@/features/student/application/lib/application'
import useFormValues from '@/features/student/hooks/useFormValues'
import { completeStep, saveSection, selectStudent } from '@/features/student/slice'

const emptyRequest = {
  instituteName: '',
  city: '',
  district: '',
  phone: '',
  contactPerson: '',
  courseName: '',
  courseFee: '',
  instalments: '1',
}

const RequestInstitute = () => {
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const { eligibility } = useSelector(selectStudent)
  const [receipt, setReceipt] = useState('')
  const { values, field } = useFormValues(emptyRequest)

  // TODO: send the request through the API.
  const handleSubmit = () => {
    dispatch(saveSection({ section: 'courseFee', values: { requestedInstitute: values.instituteName } }))
    dispatch(completeStep(4))
    navigate('/student/documents')
  }

  return (
    <ScreenCard
      title="Request your institute"
      description="We’ll contact the institute and confirm the fee. No money goes to an institute until it’s approved."
      onSubmit={handleSubmit}
      blockedReason={receipt ? '' : 'Upload the fee receipt or brochure.'}
      actions={
        <>
          <Button to="/student/course-fee" variant="text">
            Back to catalogue
          </Button>
          <Button type="submit">Send request</Button>
        </>
      }
    >
      <FormInput {...field('instituteName')} label="Institute name" required />

      <FieldGrid>
        <FormInput {...field('city')} label="City" required />
        <FormSelect
          {...field('district')}
          label="District"
          options={districts}
          placeholder="Choose…"
          required
        />
        <FormInput {...field('phone')} label="Institute phone" type="tel" required />
        <FormInput {...field('contactPerson')} label="Contact person (optional)" />
        <FormInput name="exam" label="Exam" value={eligibility.exam} readOnly />
        <FormInput {...field('courseName')} label="Course name" required />
        <FormInput
          {...field('courseFee')}
          label="Course fee (₹)"
          {...amountProps}
          required
          hint="As on the receipt or brochure. The verifier checks it with the institute."
        />
        <FormSelect {...field('instalments')} label="Instalments" options={['1', '2', '3', '4']} />
      </FieldGrid>

      <UploadControl
        label="Upload fee receipt or brochure"
        fileName={receipt}
        onSelect={(file) => setReceipt(file.name)}
      />

      <Notice>
        You can keep filling your application. You can submit it only after the institute is approved.
      </Notice>
    </ScreenCard>
  )
}

export default RequestInstitute
