import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { Button, ScreenCard } from '@/shared/components/common'
import { PanelRow } from '@/features/student/components/common'
import { FormInput } from '@/shared/components/form'
import { FieldGrid, PillGroup, UploadControl } from '@/features/student/components/form'
import { incomeBands, incomeProofTypes } from '@/features/student/data/options'
import { amountProps } from '@/features/student/application/lib/application'
import useFormValues from '@/features/student/hooks/useFormValues'
import { DATE_ERROR, parseDate, toNumber } from '@/features/student/lib/format'
import { saveSection, selectStudent } from '@/features/student/slice'

// Set by the admin; will come from the API.
const ISSUED_AFTER = { label: '1 Apr 2026', date: new Date(2026, 3, 1) }

const describeFile = ({ name, size }) => `${name} · ${Math.max(0.1, size / 1024 / 1024).toFixed(1)} MB`

const getAmountError = (amount, bandLabel) => {
  const value = toNumber(amount)
  const band = incomeBands.find(({ label }) => label === bandLabel)

  if (value > 300000) return 'Must be ₹3,00,000 or less.'
  return value < band.min || value > band.max ? `Does not match your income band (${bandLabel}).` : ''
}

const getDateError = (value) => {
  const date = parseDate(value)
  if (!date) return DATE_ERROR
  if (date > new Date()) return 'The issue date can’t be in the future.'
  return date <= ISSUED_AFTER.date ? `Must be issued after ${ISSUED_AFTER.label}.` : ''
}

const IncomeProof = () => {
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const { eligibility, documents } = useSelector(selectStudent)
  const { values, field, choiceField } = useFormValues(documents.income)
  const [file, setFile] = useState(documents.files.income ?? '')

  const amountError = values.amount && getAmountError(values.amount, eligibility.income)
  const dateError = values.issueDate.length >= 10 ? getDateError(values.issueDate) : ''
  const isValid = file && !amountError && !getDateError(values.issueDate)

  const handleSubmit = () => {
    dispatch(
      saveSection({
        section: 'documents',
        values: { income: values, files: { ...documents.files, income: file } },
      }),
    )
    navigate('/student/documents')
  }

  return (
    <ScreenCard
      title="Upload income proof"
      description="Make sure the whole page is visible and readable."
      onSubmit={handleSubmit}
      actions={
        <>
          <Button to="/student/documents" variant="text">
            Cancel
          </Button>
          <Button type="submit" disabled={!isValid}>
            Save document
          </Button>
        </>
      }
    >
      {file ? (
        <PanelRow title={file}>
          <UploadControl
            layout="link"
            label="Replace"
            onSelect={(selected) => setFile(describeFile(selected))}
          />
        </PanelRow>
      ) : (
        <UploadControl label="Upload income proof" onSelect={(selected) => setFile(describeFile(selected))} />
      )}

      <PillGroup
        label="Proof type"
        options={Object.keys(incomeProofTypes)}
        {...choiceField('type')}
        hint="For ITR this field becomes “Acknowledgement number”. For salary slip, “Employer name”."
      />

      <FormInput {...field('number')} label={incomeProofTypes[values.type]} required />

      <FieldGrid>
        <FormInput
          {...field('amount')}
          label="Annual family income"
          {...amountProps}
          pattern="₹?[0-9,]+"
          required
          hint={`Must be ₹3,00,000 or less. Matches your band (${eligibility.income}).`}
          error={amountError}
        />
        <FormInput
          {...field('issueDate')}
          label="Issue date"
          placeholder="DD/MM/YYYY"
          inputMode="numeric"
          required
          hint={`Must be issued after ${ISSUED_AFTER.label} (set by admin).`}
          error={dateError}
        />
      </FieldGrid>
    </ScreenCard>
  )
}

export default IncomeProof
