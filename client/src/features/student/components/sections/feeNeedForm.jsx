import { useState } from 'react'
import FormCard from '../common/formCard'
import FormButton from '../common/formButton'

const FeeNeedForm = ({ data, onSubmit, onBack }) => {
  const [costs, setCosts] = useState(data.costs.initialItems)

  const handleCostChange = (id, field, value) => {
    setCosts((previous) => previous.map((item) => (item.id === id ? { ...item, [field]: value } : item)))
  }

  const handleAddCost = () => {
    setCosts((previous) => [
      ...previous,
      {
        id: Date.now(),
        type: data.costs.options[0]?.value || '',
        amount: '',
      },
    ])
  }

  const totalCost = costs.reduce((total, item) => total + (Number(item.amount) || 0), 0)

  const totalDeduction = data.deductions.items.reduce((total, item) => total + (Number(item.amount) || 0), 0)

  const totalNeed = Math.max(0, totalCost - totalDeduction)

  const formatAmount = (amount) => `₹${Number(amount || 0).toLocaleString('en-IN')}`

  const handleSubmit = () => {
    onSubmit?.({
      costs,
      deductions: data.deductions.items,
      totalCost,
      totalDeduction,
      totalNeed,
    })
  }

  return (
    <>
      <div className="mx-auto w-full max-w-[774px]">
        <FormCard title={data.title}>
          <div className="space-y-3">
            <p className="text-sm leading-5 text-[#697386]">{data.description}</p>

            {/* Costs */}
            <div className="rounded-xl border border-[#E2E5EB] bg-white p-3">
              <h3 className="mb-2 text-sm font-semibold text-[#20242D]">{data.costs.title}</h3>

              <div className="space-y-2">
                {costs.map((item) => (
                  <div key={item.id} className="grid grid-cols-2 gap-2">
                    <select
                      value={item.type}
                      onChange={(event) => handleCostChange(item.id, 'type', event.target.value)}
                      aria-label={data.costs.title}
                      className="h-10 min-w-0 rounded-lg border border-[#D9DDE5] bg-white px-2 text-sm text-[#20242D] outline-none focus:border-[#24458F]"
                    >
                      {data.costs.options.map((option) => (
                        <option key={option.value} value={option.value}>
                          {option.label}
                        </option>
                      ))}
                    </select>

                    <input
                      type="number"
                      min="0"
                      value={item.amount}
                      onChange={(event) => handleCostChange(item.id, 'amount', event.target.value)}
                      placeholder={data.costs.amountPlaceholder}
                      aria-label={data.costs.amountPlaceholder}
                      className="h-10 min-w-0 rounded-lg border border-[#D9DDE5] bg-white px-2 text-sm text-[#20242D] outline-none focus:border-[#24458F]"
                    />
                  </div>
                ))}
              </div>

              <button
                type="button"
                onClick={handleAddCost}
                className="mt-2 text-xs text-[#697386] underline underline-offset-2 hover:text-[#24458F]"
              >
                {data.costs.addButton}
              </button>
            </div>

            {/* Deductions */}
            <div className="rounded-xl border border-[#E2E5EB] bg-white p-3">
              <h3 className="mb-2 text-sm font-semibold text-[#20242D]">{data.deductions.title}</h3>

              <div className="space-y-2">
                {data.deductions.items.map((item) => (
                  <div key={item.id} className="flex items-center justify-between gap-3 text-sm">
                    <span className="text-[#697386]">{item.label}</span>

                    <span className="font-medium text-[#20242D]">− {formatAmount(item.amount)}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Total Need */}
            <div className="flex items-center justify-between gap-3 pt-1">
              <span className="text-base font-semibold text-[#20242D]">{data.total.label}</span>

              <span className="text-base font-bold text-[#20242D]">{formatAmount(totalNeed)}</span>
            </div>

            {/* Fee Letter */}
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="text-[#697386]">
                {data.document.label}: {data.document.fileName}
              </span>

              <span className="rounded-full bg-[#E8F8F0] px-3 py-1 font-semibold text-[#23845B]">
                {data.document.status}
              </span>
            </div>
          </div>
        </FormCard>
      </div>

      {/* Desktop Buttons */}
      <div className="mx-auto mt-4 hidden w-full max-w-[774px] items-center justify-end gap-5 sm:flex">
        <FormButton variant="secondary" onClick={onBack}>
          {data.buttons.back}
        </FormButton>

        <FormButton onClick={handleSubmit}>{data.buttons.continue}</FormButton>
      </div>

      {/* Mobile Fixed Buttons */}
      <div className="fixed bottom-0 left-0 right-0 z-30 flex flex-col gap-2 border-t border-[#E2E5EB] bg-white px-4 py-3 sm:hidden">
        <FormButton onClick={handleSubmit} className="w-full">
          {data.buttons.continue}
        </FormButton>

        <FormButton variant="secondary" onClick={onBack} className="w-full">
          {data.buttons.back}
        </FormButton>
      </div>
    </>
  )
}

export default FeeNeedForm
