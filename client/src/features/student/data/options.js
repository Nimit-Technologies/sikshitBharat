// The choices in the student forms. Where the API uses its own codes, the options are a map from the
// label on screen to the code; lib/mappers.js translates.
export const classCodes = { 'Class 11': 'CLASS_11', 'Class 12': 'CLASS_12', Dropper: 'DROPPER' }
export const exams = ['JEE', 'NEET', 'CUET']
export const passingYears = ['2026', '2025', '2024 or earlier']
export const relationshipCodes = {
  Mother: 'MOTHER',
  Father: 'FATHER',
  'Legal guardian': 'LEGAL_GUARDIAN',
  Grandparent: 'GRANDPARENT',
  Sibling: 'SIBLING',
  Other: 'OTHER',
}
export const photoChoices = ['Yes, show photo', 'No, hide photo']
export const genderCodes = { Male: 'MALE', Female: 'FEMALE', Other: 'OTHER' }
export const casteCodes = { General: 'GENERAL', OBC: 'OBC', SC: 'SC', ST: 'ST', EWS: 'EWS' }
export const boardCodes = { CBSE: 'CBSE', ICSE: 'ICSE', 'State board': 'STATE_BOARD', Other: 'OTHER' }
export const mediumCodes = { Hindi: 'HINDI', English: 'ENGLISH', Other: 'OTHER' }
export const schoolTypeCodes = { Government: 'GOVERNMENT', Private: 'PRIVATE', Aided: 'AIDED' }
export const costCodes = { Books: 'BOOKS', 'Test series': 'TEST_SERIES', Other: 'OTHER' }
export const deductionCodes = {
  'Institute discount': 'DISCOUNT',
  'Other scholarship': 'OTHER_SCHOLARSHIP',
  'Family contribution': 'FAMILY_CONTRIBUTION',
}
export const incomeProofCodes = {
  'Income certificate': 'INCOME_CERTIFICATE',
  'Salary slip': 'SALARY_SLIP',
  ITR: 'ITR',
}

export const class10PassedIn = ['Mar 2026', 'Mar 2025', 'Mar 2024', 'Mar 2023', 'Mar 2022']
export const class12PassedIn = ['Mar 2026', 'Mar 2025']

// Input props for a board percentage.
export const percentageProps = { type: 'number', min: '0', max: '100', step: '0.01', required: true }

export const cuetSubjects = [
  'English',
  'Physics',
  'Chemistry',
  'Mathematics',
  'Biology',
  'Economics',
  'Accountancy',
  'General Test',
]

export const incomeBands = [
  { label: 'Up to ₹1 lakh', code: 'UP_TO_1L', min: 0, max: 100000 },
  { label: '₹1–2 lakh', code: 'FROM_1L_TO_2L', min: 100000, max: 200000 },
  { label: '₹2–3 lakh', code: 'FROM_2L_TO_3L', min: 200000, max: 300000 },
  { label: 'More than ₹3 lakh', code: 'ABOVE_3L', min: 300001, max: Infinity },
]
export const incomeBandCodes = Object.fromEntries(incomeBands.map(({ label, code }) => [label, code]))

// The number asked for depends on the kind of income proof.
export const incomeProofNumbers = {
  'Income certificate': 'Certificate number',
  'Salary slip': 'Employer name',
  ITR: 'Acknowledgement number',
}

export const states = [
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
