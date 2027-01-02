export const API_PREFIX = '/api/v1'

// Presigned URL lifetimes, in seconds.
export const UPLOAD_URL_TTL = 5 * 60
export const DOWNLOAD_URL_TTL = 5 * 60

// Version of the Terms and Privacy notice accepted at sign-up.
export const TERMS_VERSION = 'v1'

// Version of the consent text shown in step 1.
export const CONSENT_VERSION = 'v1.1'

export const DRAFT_DAYS = 30

export const OTP_RESEND_SECONDS = 30
export const OTP_MAX_ATTEMPTS = 5
export const OTP_LOCK_MINUTES = 15

export const MAX_UPLOAD_SIZE = '5mb'

// Below this attendance, a monthly update is flagged AT_RISK.
export const MIN_ATTENDANCE_PCT = 75

// The Indian academic year starts in April (month index 3).
export const ACADEMIC_YEAR_START_MONTH = 3

// Eligibility defaults, used when admin has not saved an EligibilitySetting.
// Money is in paise.
export const DEFAULT_ELIGIBILITY = {
  maxFamilyIncome: 3_00_000 * 100,
  minClass10Pct: 60,
  maxDropYears: 1,
}

// Per-exam overrides of the defaults above.
export const EXAM_ELIGIBILITY_DEFAULTS = {
  NEET: { minClass10Pct: 70 },
}

// Subjects of the monthly update. CUET uses the ones the student picked in step 4.
export const EXAM_SUBJECTS = {
  JEE: ['Physics', 'Chemistry', 'Mathematics'],
  NEET: ['Physics', 'Chemistry', 'Biology'],
}
export const CUET_SUBJECTS = [
  'English',
  'Physics',
  'Chemistry',
  'Mathematics',
  'Biology',
  'Economics',
  'Accountancy',
  'General Test',
]

export const EXAMS = ['JEE', 'NEET', 'CUET']
export const STUDENT_TYPES = ['CLASS_11', 'CLASS_12', 'DROPPER']
export const INCOME_BANDS = ['UP_TO_1L', 'FROM_1L_TO_2L', 'FROM_2L_TO_3L', 'ABOVE_3L']

// Upper limit of each income band, in paise. ABOVE_3L has no upper limit.
export const INCOME_BAND_MAX = {
  UP_TO_1L: 1_00_000 * 100,
  FROM_1L_TO_2L: 2_00_000 * 100,
  FROM_2L_TO_3L: 3_00_000 * 100,
  ABOVE_3L: Infinity,
}

// States and union territories of India.
export const INDIAN_STATES = [
  'Andaman and Nicobar Islands',
  'Andhra Pradesh',
  'Arunachal Pradesh',
  'Assam',
  'Bihar',
  'Chandigarh',
  'Chhattisgarh',
  'Dadra and Nagar Haveli and Daman and Diu',
  'Delhi',
  'Goa',
  'Gujarat',
  'Haryana',
  'Himachal Pradesh',
  'Jammu and Kashmir',
  'Jharkhand',
  'Karnataka',
  'Kerala',
  'Ladakh',
  'Lakshadweep',
  'Madhya Pradesh',
  'Maharashtra',
  'Manipur',
  'Meghalaya',
  'Mizoram',
  'Nagaland',
  'Odisha',
  'Puducherry',
  'Punjab',
  'Rajasthan',
  'Sikkim',
  'Tamil Nadu',
  'Telangana',
  'Tripura',
  'Uttar Pradesh',
  'Uttarakhand',
  'West Bengal',
]
