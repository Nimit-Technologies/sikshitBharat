import { useEffect, useState } from 'react'
import { useCheckEligibilityQuery } from '@/features/student/api'
import { getRuleErrors, hasAnswers } from '@/features/student/lib/eligibility'
import { fromAnswers } from '@/features/student/lib/mappers'

const TYPING_PAUSE = 400

// Checks the answers with the API while they are filled in. `isChecked` is false until the result
// is for these exact answers.
export default function useEligibilityCheck(values) {
  const answers = hasAnswers(values) ? JSON.stringify(fromAnswers(values)) : ''
  const [settled, setSettled] = useState(answers)

  useEffect(() => {
    const timer = setTimeout(() => setSettled(answers), TYPING_PAUSE)
    return () => clearTimeout(timer)
  }, [answers])

  const { currentData, error } = useCheckEligibilityQuery(settled && JSON.parse(settled), {
    skip: !settled,
  })
  const result = settled === answers ? currentData : undefined

  return {
    isChecked: Boolean(result),
    isEligible: result?.eligible ?? false,
    institutes: result?.institutesAvailable ?? 0,
    errors: getRuleErrors(result?.failedRules),
    error: settled === answers ? error : undefined,
  }
}
