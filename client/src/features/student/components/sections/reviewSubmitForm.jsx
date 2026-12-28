import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import FormCard from '../common/formCard'
import FormButton from '../common/formButton'

const ReviewSubmitForm = ({ data, onSubmit, onSave }) => {
  const navigate = useNavigate()
  const [confirmed, setConfirmed] = useState(false)

  const handleSubmit = () => {
    if (!confirmed) return
    onSubmit?.()
  }

  return (
    <>
      <div className="mx-auto w-full max-w-[774px]">
        <FormCard title={data.title}>
          <div className="space-y-2">
            <p className="mb-3 text-sm text-[#697386]">{data.description}</p>

            {data.sections.map((section) => (
              <div key={section.id} className="rounded-xl border border-[#E2E5EB] bg-white px-3 py-3">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="text-sm font-semibold text-[#20242D]">{section.title}</h3>

                  {section.editPath ? (
                    <button
                      type="button"
                      onClick={() => navigate(section.editPath)}
                      className="shrink-0 text-sm text-[#697386] underline underline-offset-2 hover:text-[#24458F]"
                    >
                      {section.editLabel}
                    </button>
                  ) : (
                    <span className="shrink-0 rounded-full bg-[#E8F8F0] px-3 py-1 text-xs font-semibold text-[#23845B]">
                      {section.completed} of {section.total}
                    </span>
                  )}
                </div>

                {section.description && <p className="mt-1 text-sm text-[#697386]">{section.description}</p>}
              </div>
            ))}

            {/* Confirmation */}
            <label className="flex cursor-pointer items-center gap-3 pt-2">
              <input
                type="checkbox"
                checked={confirmed}
                onChange={(event) => setConfirmed(event.target.checked)}
                className="h-4 w-4 cursor-pointer accent-[#24458F]"
              />

              <span className="text-sm text-[#697386]">{data.confirmation.label}</span>
            </label>
          </div>
        </FormCard>
      </div>

      {/* Desktop Actions */}
      <div className="mx-auto mt-4 hidden w-full max-w-[774px] items-center justify-end gap-5 sm:flex">
        <FormButton variant="secondary" onClick={onSave}>
          {data.buttons.save}
        </FormButton>

        <FormButton onClick={handleSubmit} disabled={!confirmed}>
          {data.buttons.submit}
        </FormButton>
      </div>

      {/* Mobile Fixed Actions */}
      <div className="fixed bottom-0 left-0 right-0 z-30 flex flex-col gap-2 border-t border-[#E2E5EB] bg-white px-4 py-3 sm:hidden">
        <FormButton onClick={handleSubmit} disabled={!confirmed} className="w-full">
          {data.buttons.submit}
        </FormButton>

        <FormButton variant="secondary" onClick={onSave} className="w-full">
          {data.buttons.save}
        </FormButton>
      </div>
    </>
  )
}

export default ReviewSubmitForm
