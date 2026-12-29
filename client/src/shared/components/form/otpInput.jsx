import { useRef } from 'react'

const LENGTH = 6

// `value` is a string where a blank box is a space, so every digit keeps its position.
const OtpInput = ({ label, value, onChange }) => {
  const inputs = useRef([])
  const digits = Array.from({ length: LENGTH }, (_, index) => (value[index] ?? '').trim())

  const update = (nextDigits) => onChange(nextDigits.map((digit) => digit || ' ').join(''))

  // Typing fills one box; pasting the whole code fills the rest too.
  const handleChange = (index, text) => {
    const typed = text.replace(/\D/g, '').slice(0, LENGTH - index)
    const nextDigits = [...digits]

    if (!typed) nextDigits[index] = ''
    else [...typed].forEach((digit, offset) => (nextDigits[index + offset] = digit))

    update(nextDigits)
    if (typed) inputs.current[Math.min(index + typed.length, LENGTH - 1)]?.focus()
  }

  const handleKeyDown = (index, event) => {
    if (event.key === 'Backspace' && !digits[index] && index > 0) inputs.current[index - 1].focus()
  }

  return (
    <div role="group" aria-label={label} className="flex flex-col gap-2">
      <div className="text-[13px] font-semibold text-student-label">{label}</div>

      <div className="flex gap-2 sm:gap-2.5">
        {digits.map((digit, index) => (
          <input
            key={index}
            ref={(element) => {
              inputs.current[index] = element
            }}
            value={digit}
            inputMode="numeric"
            autoComplete={index === 0 ? 'one-time-code' : 'off'}
            aria-label={`Digit ${index + 1}`}
            onChange={(event) => handleChange(index, event.target.value)}
            onKeyDown={(event) => handleKeyDown(index, event)}
            onFocus={(event) => event.target.select()}
            className="h-12 w-full max-w-[52px] rounded-lg border border-student-border bg-white text-center text-lg text-black outline-none focus:border-student-blue focus:ring-2 focus:ring-student-blue/20"
          />
        ))}
      </div>
    </div>
  )
}

export default OtpInput
