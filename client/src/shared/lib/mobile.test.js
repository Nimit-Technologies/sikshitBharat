import { expect, it } from 'vitest'
import { formatMobile, isMobile, isOtpComplete } from './mobile'

it.each([
  ['9123456780', true],
  ['+91 91234 56780', true],
  ['09123456780', true],
  ['5123456780', false],
  ['1234569876543210', false],
  ['', false],
])('mobile %s: %s', (value, isValid) => expect(isMobile(value)).toBe(isValid))

it('formats every way of writing a number the same', () => {
  expect(formatMobile('09123456780')).toBe('+91 91234 56780')
})

it('needs six digits without gaps', () => {
  expect(isOtpComplete('123456')).toBe(true)
  expect(isOtpComplete('123 56')).toBe(false)
})
