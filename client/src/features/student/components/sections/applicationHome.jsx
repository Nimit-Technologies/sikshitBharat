import { FormCard, FormButton } from '../common'

const ApplicationHome = ({ data, onSaveAndExit, onContinue }) => {
  const getStatusStyle = (status) => {
    const styles = {
      done: 'bg-[#E8F7F0] text-[#287653]',
      waiting: 'bg-[#FFF2E8] text-[#A34F20]',
      locked: 'bg-[#F1F2F4] text-[#555B63]',
    }

    return styles[status] || styles.locked
  }

  return (
    <div className="w-full">
      <FormCard title={data.title}>
        <div className="space-y-4">
          <div className="rounded-xl bg-[#EDF5FF] px-3 py-3 text-xs leading-relaxed text-[#405779] sm:text-sm">
            {data.draftMessage}
          </div>

          <div className="rounded-xl border border-[#E1E4E9] bg-white p-2 sm:p-3">
            <div className="space-y-0.5">
              {data.steps.map((step) => (
                <div
                  key={step.id}
                  className="flex min-h-[25px] items-center justify-between gap-2 rounded-lg px-1 py-1"
                >
                  <span className="min-w-0 text-xs text-[#292D34] sm:text-sm">
                    {step.id} · {step.name}
                  </span>

                  <span
                    className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-semibold sm:px-2.5 sm:py-1 sm:text-xs ${getStatusStyle(
                      step.status,
                    )}`}
                  >
                    {step.statusLabel}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <p className="text-xs text-[#737780] sm:text-sm">{data.footerNote}</p>
        </div>
      </FormCard>

      {/* Action Buttons */}
      <div className="fixed bottom-0 left-0 z-30 w-full border-t border-[#E5E7EB] bg-white px-4 pb-5 pt-3 sm:static sm:mt-5 sm:flex sm:justify-end sm:gap-3 sm:border-0 sm:bg-transparent sm:p-0">
        <div className="flex flex-col-reverse gap-2 sm:flex-row sm:gap-3">
          <FormButton
            variant="outline"
            block
            onClick={onSaveAndExit}
            className="border-0 text-[#2855A6] sm:w-auto"
          >
            {data.buttons.saveAndExit}
          </FormButton>

          <FormButton block onClick={onContinue} className="sm:w-auto sm:min-w-[190px]">
            {data.buttons.continue}
          </FormButton>
        </div>
      </div>
    </div>
  )
}

export default ApplicationHome
