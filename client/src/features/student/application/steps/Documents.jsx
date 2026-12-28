import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { Button, Notice, ScreenCard, SmallText } from '@/shared/components/common'
import { Badge, DigilockerButton, Panel } from '@/features/student/components/common'
import { FormInput } from '@/shared/components/form'
import { UploadControl } from '@/features/student/components/form'
import { getMissingDocuments } from '@/features/student/application/lib/application'
import { formatDate, formatRupees, toNumber } from '@/features/student/lib/format'
import { completeStep, saveSection, selectStudent } from '@/features/student/slice'

const UploadStatus = ({ isUploaded, isOptional }) => {
  if (isUploaded) return <Badge tone="success">Uploaded</Badge>
  return isOptional ? <Badge>Optional</Badge> : <Badge tone="warning">Missing</Badge>
}

const DocumentRow = ({ title, numberLabel, number, onNumberChange, detail, status, action, id }) => (
  <div className="grid grid-cols-1 gap-2 border-b border-gray-100 py-3 sm:grid-cols-[1.3fr_1.4fr_auto] sm:items-end sm:gap-4">
    <div className="text-sm font-medium sm:pb-2.5">{title}</div>

    {numberLabel ? (
      <FormInput name={`${id}Number`} label={numberLabel} value={number} onChange={onNumberChange} />
    ) : (
      <SmallText>{detail}</SmallText>
    )}

    <div className="flex flex-wrap items-center gap-2.5 sm:pb-2.5">
      {status}
      {action}
    </div>
  </div>
)

const Documents = () => {
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const { eligibility, school, documents } = useSelector(selectStudent)
  const { files, numbers, income } = documents
  const missing = getMissingDocuments(eligibility, files)

  const save = (values) => dispatch(saveSection({ section: 'documents', values }))

  // TODO: fetch the documents from DigiLocker through the API.
  const handleFetch = () => {
    save({ isDigilockerFetched: true })
    dispatch(saveSection({ section: 'eligibility', values: { digilocker: true } }))
  }

  const handleContinue = () => {
    if (missing.length === 0) dispatch(completeStep(5))
    navigate('/student/story')
  }

  const renderRow = ({ id, title, numberLabel, detail, isOptional, accept }) => {
    return (
      <DocumentRow
        key={id}
        id={id}
        title={title}
        numberLabel={numberLabel}
        number={numbers[id] ?? ''}
        onNumberChange={(event) => save({ numbers: { ...numbers, [id]: event.target.value } })}
        detail={detail}
        status={<UploadStatus isUploaded={Boolean(files[id])} isOptional={isOptional} />}
        action={
          <UploadControl
            layout="link"
            accept={accept}
            label={files[id] ? 'Replace' : 'Upload'}
            onSelect={(file) => save({ files: { ...files, [id]: file.name } })}
          />
        }
      />
    )
  }

  return (
    <ScreenCard
      title="Upload your documents"
      description="PDF, JPG or PNG, up to 5 MB each. Documents from DigiLocker don’t need uploading."
      actions={
        <>
          <Button to="/student/course-fee" variant="text">
            Back
          </Button>
          <Button onClick={handleContinue}>
            Continue{missing.length > 0 && ` (${missing.length} missing)`}
          </Button>
        </>
      }
    >
      <Panel
        title="DigiLocker"
        tone="muted"
        aside={<DigilockerButton isFetched={documents.isDigilockerFetched} onFetch={handleFetch} />}
      >
        <SmallText>
          Fetch your masked Aadhaar and any certificates your state issues on DigiLocker (income, caste).
        </SmallText>
      </Panel>

      <Panel>
        {eligibility.digilocker ? (
          <DocumentRow
            title="Class 10 marksheet / certificate"
            detail={`Fetched in step 3 · ${school.class10Certificate}`}
            status={<Badge tone="success">From DigiLocker</Badge>}
          />
        ) : (
          renderRow({
            id: 'class10',
            title: 'Class 10 marksheet / certificate',
            numberLabel: 'Certificate number',
          })
        )}

        {renderRow({ id: 'aadhaar', title: 'Masked Aadhaar', numberLabel: 'Aadhaar last 4 digits' })}

        <DocumentRow
          title="Income proof"
          detail={
            files.income
              ? `${income.type} · ${formatRupees(toNumber(income.amount))} · issued ${formatDate(income.issueDate)}`
              : ''
          }
          status={<UploadStatus isUploaded={Boolean(files.income)} />}
          action={
            <Button to="/student/income-proof" variant="link">
              {files.income ? 'Replace' : 'Upload'}
            </Button>
          }
        />

        {renderRow({ id: 'schoolId', title: 'School ID card', numberLabel: 'School ID number' })}
        {renderRow({ id: 'bonafide', title: 'Bonafide certificate', numberLabel: 'Certificate number' })}
        {renderRow({
          id: 'photo',
          title: 'Photo',
          detail: 'JPG or PNG · face clearly visible, plain background',
          accept: '.jpg,.jpeg,.png',
        })}
        {renderRow({
          id: 'caste',
          title: 'Caste certificate',
          numberLabel: 'Certificate number',
          isOptional: true,
        })}
        {renderRow({
          id: 'consentForm',
          title: 'Guardian consent form (signed)',
          detail: 'Only if the paper form was used in step 1',
          isOptional: true,
        })}
      </Panel>

      <Panel title="Droppers only" tone="dashed" aside={<Badge>Hidden for Class 11 and 12</Badge>}>
        {renderRow({ id: 'class12', title: 'Class 12 marksheet', numberLabel: 'Certificate number' })}
      </Panel>

      <Notice>
        <strong>How to mask Aadhaar:</strong> cover the first 8 digits so only the last 4 show. Or fetch it
        from DigiLocker, which masks it for you.
      </Notice>
    </ScreenCard>
  )
}

export default Documents
