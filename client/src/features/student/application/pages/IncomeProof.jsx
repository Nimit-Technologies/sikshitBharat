import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Button, ScreenCard } from '@/shared/components/common'
import { PanelRow } from '@/features/student/components/common'
import { FormInput } from '@/shared/components/form'
import { FieldGrid, PillGroup, UploadControl } from '@/features/student/components/form'
import { incomeBands, incomeProofNumbers } from '@/features/student/data/options'
import { amountProps } from '@/features/student/application/lib/application'
import useFormValues from '@/features/student/hooks/useFormValues'
import {
  DATE_ERROR,
  formatDate,
  formatPaise,
  parseDate,
  toIsoDate,
  toNumber,
} from '@/features/student/lib/format'
import useStudent from '@/features/student/hooks/useStudent'
import { useSaveDocumentDetailsMutation, useUploadDocumentMutation } from '@/features/student/api'
import { fromIncomeProof, toIncomeProof } from '@/features/student/lib/mappers'
import { getPathAfterSaving } from '@/features/student/lib/paths'

// Shown when the form is locked and the API sends no limits.
const DEFAULT_RULES = { maxFamilyIncome: 300000 * 100, incomeCertCutoff: '2026-04-01' }

const describeFile = ({ name, size }) => `${name} · ${Math.max(0.1, size / 1024 / 1024).toFixed(1)} MB`

const getAmountError = (amount, bandLabel, limit) => {
  const value = toNumber(amount)
  const band = incomeBands.find(({ label }) => label === bandLabel)

  if (value * 100 > limit) return `Must be ${formatPaise(limit)} or less.`
  return value < band.min || value > band.max ? `Does not match your income band (${bandLabel}).` : ''
}

// `cutoff` is an ISO date set by the admin.
const getDateError = (value, cutoff) => {
  const date = parseDate(value)
  if (!date) return DATE_ERROR
  if (date > new Date()) return 'The issue date can’t be in the future.'
  return toIsoDate(value) <= cutoff.slice(0, 10) ? `Must be issued after ${formatDate(cutoff)}.` : ''
}

const IncomeProof = () => {
  const navigate = useNavigate()
  const { application, eligibility, status } = useStudent()
  const { maxFamilyIncome, incomeCertCutoff } = application.rules ?? DEFAULT_RULES
  const saved = application.documents.find(({ type }) => type === 'INCOME_PROOF')
  const { values, field, choiceField } = useFormValues(toIncomeProof(saved))
  // A newly chosen file. It is sent together with its details.
  const [file, setFile] = useState(null)
  const [uploadDocument] = useUploadDocumentMutation()
  const [saveDetails] = useSaveDocumentDetailsMutation()

  const amountError = values.amount && getAmountError(values.amount, eligibility.income, maxFamilyIncome)
  const dateError = values.issueDate.length >= 10 ? getDateError(values.issueDate, incomeCertCutoff) : ''
  const isValid = (file || saved) && !amountError && !getDateError(values.issueDate, incomeCertCutoff)
  const fileLabel = file ? describeFile(file) : saved && `Uploaded on ${formatDate(saved.updatedAt)}`

  const handleSubmit = async () => {
    if (file) {
      await uploadDocument({ type: 'INCOME_PROOF', file }).unwrap()
      // If saving the details fails, trying again must not upload the file again.
      setFile(null)
    }
    await saveDetails({ type: 'INCOME_PROOF', ...fromIncomeProof(values) }).unwrap()
    navigate(getPathAfterSaving(status, '/student/documents'))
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
      {fileLabel ? (
        <PanelRow title={fileLabel}>
          <UploadControl layout="link" label="Replace" onSelect={setFile} />
        </PanelRow>
      ) : (
        <UploadControl label="Upload income proof" onSelect={setFile} />
      )}

      <PillGroup
        label="Proof type"
        options={Object.keys(incomeProofNumbers)}
        {...choiceField('type')}
        hint="For ITR this field becomes “Acknowledgement number”. For salary slip, “Employer name”."
      />

      <FormInput {...field('number')} label={incomeProofNumbers[values.type]} required />

      <FieldGrid>
        <FormInput
          {...field('amount')}
          label="Annual family income"
          {...amountProps}
          pattern="₹?[0-9,]+"
          required
          hint={`Must be ${formatPaise(maxFamilyIncome)} or less. Matches your band (${eligibility.income}).`}
          error={amountError}
        />
        <FormInput
          {...field('issueDate')}
          label="Issue date"
          placeholder="DD/MM/YYYY"
          inputMode="numeric"
          required
          hint={`Must be issued after ${formatDate(incomeCertCutoff)} (set by admin).`}
          error={dateError}
        />
      </FieldGrid>
    </ScreenCard>
  )
}

export default IncomeProof
