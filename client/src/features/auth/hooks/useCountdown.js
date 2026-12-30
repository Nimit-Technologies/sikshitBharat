import { useEffect, useState } from 'react'

// Counts down from `seconds`. Call `restart` to begin again, from another length if given.
export default function useCountdown(seconds) {
  const [endsAt, setEndsAt] = useState(() => Date.now() + seconds * 1000)
  const [remaining, setRemaining] = useState(seconds)

  useEffect(() => {
    const update = () => setRemaining(Math.max(0, Math.ceil((endsAt - Date.now()) / 1000)))
    update()
    const timer = setInterval(update, 1000)
    return () => clearInterval(timer)
  }, [endsAt])

  return {
    remaining,
    label: `${Math.floor(remaining / 60)}:${String(remaining % 60).padStart(2, '0')}`,
    restart: (from = seconds) => setEndsAt(Date.now() + from * 1000),
  }
}
