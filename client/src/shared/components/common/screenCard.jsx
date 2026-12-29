import { useState } from 'react'
import Notice from './notice'

// The white card every screen is built from, with its actions below.
// Becomes a form when `onSubmit` is given. `blockedReason` says what is still missing: while it is
// set, submitting shows it instead of calling `onSubmit`.
const ScreenCard = ({ title, description, actions, onSubmit, blockedReason, children }) => {
  const [hasTried, setHasTried] = useState(false)
  const Wrapper = onSubmit ? 'form' : 'div'

  const handleSubmit = (event) => {
    event.preventDefault()
    setHasTried(true)
    if (!blockedReason) onSubmit()
  }

  return (
    <Wrapper onSubmit={onSubmit && handleSubmit} className="flex flex-col gap-5">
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
