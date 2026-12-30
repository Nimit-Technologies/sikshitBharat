import { Button } from '@/shared/components/common'
import { Badge, Panel, PanelRow } from '@/features/student/components/common'
import { FormField, FormInput } from '@/shared/components/form'
import { FormSelect, UploadControl } from '@/features/student/components/form'
import { useUploadDocumentMutation } from '@/features/student/api'
import { costCodes } from '@/features/student/data/options'
import { amountProps, getRequestedNeed } from '@/features/student/application/lib/application'
import { formatPaise, formatRupees } from '@/features/student/lib/format'

const updateRow = (rows, id, changes) => rows.map((row) => (row.id === id ? { ...row, ...changes } : row))
const nextId = (rows) => Math.max(0, ...rows.map((row) => row.id)) + 1

const rowStyles = 'grid grid-cols-1 gap-3 sm:grid-cols-[2fr_1.4fr_1fr]'

// `batch` is the chosen one, or undefined. A cost's `proof` is the id of its uploaded document.
const FeeNeed = ({ instituteName, batch, costs, deductions, onCostsChange, onDeductionsChange }) => {
  const [uploadDocument] = useUploadDocumentMutation()

  // The other rows can change while the file uploads, so only this row is updated afterwards.
  const handleProof = async (id, file) => {
    const document = await uploadDocument({ type: 'FEE_PROOF', file }).unwrap()
    onCostsChange((rows) => updateRow(rows, id, { proof: document.id }))
  }

  return (
    <>
      <Panel title="Costs">
        <PanelRow
          title="Course fee"
          detail={
            batch
              ? `Filled from ${instituteName}’s fee list · ${batch.instalments.length} instalments · can’t be edited`
              : 'Filled in when you choose a batch.'
          }
        >
          {batch && <span className="text-sm font-semibold">{formatPaise(batch.fee)}</span>}
        </PanelRow>

        <p className="text-[13px] font-semibold leading-normal text-student-label">
          Other costs (optional, with proof)
        </p>

        {costs.map(({ id, type, amount, proof }) => {
          const update = (changes) => onCostsChange(updateRow(costs, id, changes))

          return (
            <div key={id} className={`${rowStyles} items-start`}>
              <FormSelect
                name={`costType${id}`}
                label="Cost type"
                options={Object.keys(costCodes)}
                placeholder="Choose…"
                required={Boolean(amount)}
                value={type}
                onChange={(event) => update({ type: event.target.value })}
              />
              <FormInput
                name={`costAmount${id}`}
                label="Amount (₹)"
                value={amount}
                onChange={(event) => update({ amount: event.target.value })}
                placeholder="0"
                {...amountProps}
              />
              <FormField label="Proof">
                <div className={`flex items-center gap-2 ${proof ? 'py-[9px]' : ''}`}>
                  {proof && <Badge tone="success">Uploaded</Badge>}
                  <UploadControl
                    layout={proof ? 'link' : 'button'}
                    label={proof ? 'Replace' : 'Upload'}
                    className={proof ? 'font-normal' : 'px-3 py-[9px] text-[13px]'}
                    onSelect={(file) => handleProof(id, file)}
                  />
                </div>
              </FormField>
            </div>
          )
        })}

        <Button
          variant="link"
          className="self-start text-sm font-normal"
          onClick={() => onCostsChange([...costs, { id: nextId(costs), type: '', amount: '', proof: '' }])}
        >
          + Add another cost
        </Button>
      </Panel>

      <Panel title="Deductions" aside={<Badge>Optional</Badge>}>
        {deductions.map(({ id, label, amount, isCustom }) => {
          const update = (changes) => onDeductionsChange(updateRow(deductions, id, changes))

          return (
            <div key={id} className={`${rowStyles} sm:items-center`}>
              {isCustom ? (
                <FormInput
                  name={`deductionLabel${id}`}
                  aria-label="Deduction name"
                  placeholder="Deduction name"
                  required={Boolean(amount)}
                  value={label}
                  onChange={(event) => update({ label: event.target.value })}
                />
              ) : (
                <span className="text-sm">{label}</span>
              )}
              <FormInput
                name={`deductionAmount${id}`}
                aria-label={`${label || 'Deduction'} amount in rupees`}
                value={amount}
                onChange={(event) => update({ amount: event.target.value })}
                placeholder="0"
                {...amountProps}
              />
            </div>
          )
        })}

        <Button
          variant="link"
          className="self-start text-sm font-normal"
          onClick={() =>
            onDeductionsChange([
              ...deductions,
              { id: nextId(deductions), label: '', amount: '', isCustom: true },
            ])
          }
        >
          + Add a deduction
        </Button>
      </Panel>

      <div className="flex items-baseline justify-between gap-4">
        <div>
          <div className="font-bold">Requested need</div>
          <div className="text-[13px] text-student-muted">
            A verifier confirms the final amount with the institute.
          </div>
        </div>
        <output className="text-[22px] font-bold">
          {formatRupees(getRequestedNeed({ courseFee: (batch?.fee ?? 0) / 100, costs, deductions }))}
        </output>
      </div>
    </>
  )
}

export default FeeNeed
