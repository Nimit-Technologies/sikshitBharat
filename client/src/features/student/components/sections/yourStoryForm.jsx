import { useState } from 'react'
import { UserRound } from 'lucide-react'
import FormCard from '../common/formCard'
import FormButton from '../common/formButton'

const YourStoryForm = ({ data, onSubmit, onBack }) => {
  const [story, setStory] = useState(data.initialStory)
  const [showPhoto, setShowPhoto] = useState(data.photoConsent.defaultValue)

  const handleStoryChange = (event) => {
    setStory(event.target.value.slice(0, data.maxLength))
  }

  const handleSubmit = () => {
    onSubmit?.({
      story,
      showPhoto,
    })
  }

  return (
    <>
      <div className="mx-auto w-full max-w-[774px]">
        <FormCard title={data.title}>
          <div className="space-y-4">
            {/* Story */}
            <div>
              <label className="mb-2 block text-sm font-medium text-[#20242D]">{data.storyLabel}</label>

              <textarea
                value={story}
                onChange={handleStoryChange}
                maxLength={data.maxLength}
                rows={4}
                placeholder={data.storyPlaceholder}
                className="w-full resize-y rounded-xl border border-[#D9DDE5] bg-white px-3 py-3 text-sm leading-5 text-[#20242D] outline-none transition focus:border-[#24458F] focus:ring-2 focus:ring-[#24458F]/10"
              />

              <p className="mt-1 text-right text-xs text-[#697386]">
                {story.length} / {data.maxLength}
              </p>
            </div>

            {/* Photo Consent */}
            <div className="space-y-2">
              <label className="flex cursor-pointer items-center justify-between gap-3">
                <span className="text-sm text-[#20242D]">{data.photoConsent.label}</span>

                <input
                  type="checkbox"
                  checked={showPhoto}
                  onChange={(event) => setShowPhoto(event.target.checked)}
                  className="h-4 w-4 cursor-pointer accent-[#24458F]"
                />
              </label>

              <p className="text-xs leading-5 text-[#697386]">{data.photoConsent.guardianMessage}</p>
            </div>

            {/* Sponsor Preview */}
            <div className="rounded-xl border border-[#E2E5EB] bg-[#F8F9FC] p-3">
              <p className="mb-3 text-xs font-semibold text-[#697386]">{data.preview.title}</p>

              <div className="flex items-center gap-3">
                {showPhoto && data.preview.profileImage ? (
                  <img
                    src={data.preview.profileImage}
                    alt={data.preview.studentName}
                    className="h-12 w-12 rounded-full object-cover"
                  />
                ) : (
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#DCE3ED]">
                    <UserRound size={23} className="text-[#697386]" />
                  </div>
                )}

                <div className="min-w-0">
                  <p className="text-sm font-semibold text-[#20242D]">{data.preview.studentName}</p>

                  <p className="mt-1 text-xs text-[#697386]">{data.preview.studentDetails}</p>
                </div>
              </div>

              <p className="mt-3 text-xs leading-5 text-[#697386]">
                {data.preview.instituteDetails}
                {' · '}
                {data.preview.marks}
                {' · '}
                {data.preview.needLabel} {data.preview.amount}, {data.preview.amount}{' '}
                {data.preview.remainingLabel}
              </p>
            </div>
          </div>
        </FormCard>
      </div>

      {/* Desktop Actions */}
      <div className="mx-auto mt-4 hidden w-full max-w-[774px] items-center justify-end gap-5 sm:flex">
        <FormButton variant="secondary" onClick={onBack}>
          {data.buttons.back}
        </FormButton>

        <FormButton onClick={handleSubmit}>{data.buttons.continue}</FormButton>
      </div>

      {/* Mobile Fixed Actions */}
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

export default YourStoryForm
