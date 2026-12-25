import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import FormCard from '../common/formCard'
import FormButton from '../common/formButton'

const ApplicationStatusForm = ({ data, onSubmit, onView }) => {
  const navigate = useNavigate()
  const [reply, setReply] = useState(data.reply.defaultValue)

  const handleSubmit = () => {
    onSubmit?.(reply)
  }

  return (
    <>
      <div className="mx-auto w-full max-w-[774px]">
        <FormCard title={data.title}>
          <div className="space-y-3">
            {/* Application Timeline */}
            <div className="rounded-xl border border-[#E2E5EB] bg-white p-3">
              <div className="space-y-2">
                {data.timeline.map((item) => (
                  <div key={item.id} className="flex items-center justify-between gap-3">
                    <span
                      className={`text-sm ${item.active ? 'font-semibold text-[#20242D]' : 'text-[#20242D]'}`}
                    >
                      {item.label}
                    </span>

                    <span
                      className={`text-xs ${
                        item.active
                          ? 'rounded-full bg-[#FFF5E8] px-2 py-1 font-semibold text-[#9B642B]'
                          : 'text-[#697386]'
                      }`}
                    >
                      {item.date}
                    </span>
                  </div>
                ))}
              </div>

              <p className="mt-3 text-xs text-[#697386]">{data.progressText}</p>
            </div>

            {/* Verifier Message */}
            <div className="rounded-xl bg-[#FFF5E9] px-3 py-3 text-sm leading-5 text-[#96502E]">
              <span className="font-semibold">{data.verifierMessage.label}</span>{' '}
              {data.verifierMessage.message}
            </div>

            {/* Reply */}
            <div>
              <label className="mb-2 block text-sm font-medium text-[#20242D]">{data.reply.label}</label>

              <textarea
                rows={3}
                value={reply}
                onChange={(event) => setReply(event.target.value)}
                placeholder={data.reply.placeholder}
                className="w-full resize-y rounded-xl border border-[#D9DDE5] bg-white px-3 py-3 text-sm leading-5 text-[#20242D] outline-none transition focus:border-[#24458F] focus:ring-2 focus:ring-[#24458F]/10"
              />
            </div>

            {/* Document Fix */}
            <div className="flex items-center justify-between gap-3 rounded-xl border border-[#E2E5EB] bg-white px-3 py-3">
              <span className="text-sm font-semibold text-[#20242D]">{data.document.name}</span>

              <button
                type="button"
                onClick={() => navigate(data.document.path)}
                className="shrink-0 text-sm text-[#697386] underline underline-offset-2 hover:text-[#24458F]"
              >
                {data.document.action}
              </button>
            </div>
          </div>
        </FormCard>
      </div>

      {/* Desktop Actions */}
      <div className="mx-auto mt-4 hidden w-full max-w-[774px] items-center justify-end gap-5 sm:flex">
        <FormButton variant="secondary" onClick={onView}>
          {data.buttons.view}
        </FormButton>

        <FormButton onClick={handleSubmit}>{data.buttons.resubmit}</FormButton>
      </div>

      {/* Mobile Fixed Actions */}
      <div className="fixed bottom-0 left-0 right-0 z-30 flex flex-col gap-2 border-t border-[#E2E5EB] bg-white px-4 py-3 sm:hidden">
        <FormButton onClick={handleSubmit} className="w-full">
          {data.buttons.resubmit}
        </FormButton>

        <FormButton variant="secondary" onClick={onView} className="w-full">
          {data.buttons.view}
        </FormButton>
      </div>
    </>
  )
}

export default ApplicationStatusForm
