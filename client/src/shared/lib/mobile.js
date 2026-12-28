export const mobileDigits = (value) => String(value).replace(/\D/g, '').slice(-10)

// "9123456780" or "+91 91234 56780" → "+91 91234 56780"
export const formatMobile = (value) => `+91 ${mobileDigits(value).replace(/^(\d{5})/, '$1 ')}`

export const MOBILE_ERROR = 'Enter a 10-digit mobile number starting with 6, 7, 8 or 9.'

export const isMobile = (value) => /^[6-9]\d{9}$/.test(mobileDigits(value))

export const isOtpComplete = (value) => /^\d{6}$/.test(value)
