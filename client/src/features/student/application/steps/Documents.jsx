import { useNavigate } from 'react-router-dom'
import { Button, Notice, ScreenCard, SmallText } from '@/shared/components/common'
import { Badge, DigilockerButton, Panel } from '@/features/student/components/common'
import DocumentUpload, {
  DocumentRow,
  UploadStatus,
} from '@/features/student/application/components/documentUpload'
import { getMissingDocuments } from '@/features/student/application/lib/application'
import { documentLabels } from '@/features/student/data/documents'
import useStudent from '@/features/student/hooks/useStudent'
import { formatDate, formatPaise } from '@/features/student/lib/format'
import { toIncomeProof } from '@/features/student/lib/mappers'
import { getPathAfterSaving } from '@/features/student/lib/paths'

const lastFourProps = { inputMode: 'numeric', maxLength: 4, placeholder: 'Last 4 digits only' }

const Documents = () => {
  const navigate = useNavigate()
  const { application, eligibility, status, canEdit } = useStudent()
  const { documents, student } = application
  const missing = getMissingDocuments(eligibility, documents)
  const find = (type) => documents.find((document) => document.type === type)
  const incomeProof = find('INCOME_PROOF')

  const getIncomeDetail = () => {
    if (!incomeProof) return ''
    if (!incomeProof.annualIncome) return 'Uploaded. Its details are still missing.'
    return `${toIncomeProof(incomeProof).type} · ${formatPaise(incomeProof.annualIncome)} · issued ${formatDate(incomeProof.issueDate)}`
  }

  const renderUpload = (type, props) => {
    const document = find(type)
    return (
      <DocumentUpload
        key={type}
        type={type}
        document={document}
        isDisabled={!canEdit(type)}
        initialNumber={document?.certificateNo ?? ''}
        {...props}
      />
    )
  }

  return (
    <ScreenCard
      title="Upload your documents"
      description="PDF, JPG or PNG, up to 5 MB each."
      actions={
        <>
          <Button to="/student/course-fee" variant="text">
            Back
          </Button>
          <Button onClick={() => navigate(getPathAfterSaving(status, '/student/story'))}>
            Continue{missing.length > 0 && ` (${missing.length} missing)`}
          </Button>
        </>
      }
    >
      <Panel title="DigiLocker" tone="muted" aside={<DigilockerButton />}>
        <SmallText>
          Soon you can fetch your masked Aadhaar and any certificates your state issues on DigiLocker. Until
          then, please upload them below.
        </SmallText>
      </Panel>

      <Panel>
        {renderUpload('CLASS10_MARKSHEET', { numberLabel: 'Certificate number' })}
        {renderUpload('AADHAAR_MASKED', {
          numberLabel: 'Aadhaar last 4 digits',
          numberName: 'aadhaarLast4',
          initialNumber: student.aadhaarLast4 ?? '',
          numberProps: lastFourProps,
        })}

        <DocumentRow
          title={documentLabels.INCOME_PROOF}
          details={<SmallText>{getIncomeDetail()}</SmallText>}
          status={<UploadStatus isUploaded={Boolean(incomeProof)} />}
          action={
            canEdit('INCOME_PROOF') && (
              <Button to="/student/income-proof" variant="link">
                {incomeProof ? 'Replace' : 'Upload'}
              </Button>
            )
          }
        />

        {renderUpload('SCHOOL_ID', { numberLabel: 'School ID number' })}
        {renderUpload('BONAFIDE', { numberLabel: 'Certificate number' })}
        {renderUpload('PHOTO', {
          detail: 'JPG or PNG · face clearly visible, plain background',
          accept: '.jpg,.jpeg,.png',
        })}
        {renderUpload('CASTE_CERTIFICATE', { numberLabel: 'Certificate number', isOptional: true })}
      </Panel>

      <Panel title="Droppers only" tone="dashed" aside={<Badge>Hidden for Class 11 and 12</Badge>}>
        {renderUpload('CLASS12_MARKSHEET', {
          numberLabel: 'Certificate number',
          isOptional: eligibility.studentClass !== 'Dropper',
        })}
      </Panel>

      <Notice>
        <strong>How to mask Aadhaar:</strong> cover the first 8 digits so only the last 4 show.
      </Notice>
    </ScreenCard>
  )
}

export default Documents
