import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Button, Notice, ScreenCard } from '@/shared/components/common'
import { FormInput } from '@/shared/components/form'
import { FieldGrid, FormSelect, UploadControl } from '@/features/student/components/form'
import { useRequestInstituteMutation, useUploadDocumentMutation } from '@/features/student/api'
import { amountProps } from '@/features/student/application/lib/application'
import useFormValues from '@/features/student/hooks/useFormValues'
import useStudent from '@/features/student/hooks/useStudent'
import { fromInstituteRequest } from '@/features/student/lib/mappers'
import { getPathAfterSaving } from '@/features/student/lib/paths'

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
  const { eligibility, status } = useStudent()
  const [uploadDocument] = useUploadDocumentMutation()
  const [requestInstitute] = useRequestInstituteMutation()
  // { id, name } of the uploaded file
  const [receipt, setReceipt] = useState(null)
  const { values, field } = useFormValues(emptyRequest)

  const handleReceipt = async (file) => {
    const { id } = await uploadDocument({ type: 'INSTITUTE_FEE_RECEIPT', file }).unwrap()
    setReceipt({ id, name: file.name })
  }

  const handleSubmit = async () => {
    await requestInstitute({ ...fromInstituteRequest(values), proofDocumentId: receipt.id }).unwrap()
    navigate(getPathAfterSaving(status, '/student/documents'))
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
        <FormInput {...field('district')} label="District" required />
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
        fileName={receipt?.name}
        onSelect={handleReceipt}
      />

      <Notice>
        You can keep filling your application. You can submit it only after the institute is approved.
      </Notice>
    </ScreenCard>
  )
}

export default RequestInstitute
