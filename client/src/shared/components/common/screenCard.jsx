import { useRef, useState } from 'react'
import ErrorNotice from './errorNotice'
import Notice from './notice'

// The white card every screen is built from, with its actions below.
// Becomes a form when `onSubmit` is given. `blockedReason` says what is still missing: while it is
// set, submitting shows it instead of calling `onSubmit`. When `onSubmit` returns a promise, the card
// ignores more clicks until it settles, and shows the error if it fails.
const ScreenCard = ({ title, description, actions, onSubmit, blockedReason, children }) => {
  const [hasTried, setHasTried] = useState(false)
  const [isSaving, setIsSaving] = useState(false)
  const [error, setError] = useState(null)
  // State changes too late to stop a fast second click.
  const isBusy = useRef(false)
  const Wrapper = onSubmit ? 'form' : 'div'

  const handleSubmit = async (event) => {
    event.preventDefault()
    setHasTried(true)
    if (blockedReason || isBusy.current) return

    isBusy.current = true
    setIsSaving(true)
    setError(null)
    try {
      await onSubmit()
    } catch (err) {
      if (!err?.status) console.error(err)
      setError(err)
    } finally {
      isBusy.current = false
      setIsSaving(false)
    }
  }

  return (
    <Wrapper
      onSubmit={onSubmit && handleSubmit}
      aria-busy={isSaving || undefined}
      className="flex flex-col gap-5"
    >
      <div className="flex flex-col gap-[18px] rounded-[14px] border border-student-line bg-white p-4 min-[360px]:p-5 sm:px-7 sm:pb-6 sm:pt-7">
        <div className="flex flex-col gap-1.5">
          <h1 className="font-student-display text-2xl font-bold leading-tight text-student-ink sm:text-[26px]">
            {title}
          </h1>
          {description && <p className="text-sm leading-normal text-student-muted">{description}</p>}
        </div>

        {children}
      </div>

      {hasTried && blockedReason && (
        <div role="alert">
          <Notice tone="danger">{blockedReason}</Notice>
        </div>
      )}
      {!blockedReason && <ErrorNotice error={error} />}

      {isSaving && (
        <p role="status" className="text-sm text-student-muted sm:text-right">
          Please wait…
        </p>
      )}

      {/* On phones the actions are full width, with the main one (the last) on top. */}
      {actions && (
        <div className="flex flex-col-reverse gap-2 sm:flex-row sm:flex-wrap sm:items-center sm:justify-end sm:gap-3">
          {actions}
        </div>
      )}
    </Wrapper>
  )
}

export default ScreenCard
