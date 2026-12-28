export const classes = ['Class 11', 'Class 12', 'Dropper']
export const exams = ['JEE', 'NEET', 'CUET']
export const passingYears = ['2026', '2025', '2024 or earlier']
export const states = ['Bihar', 'Jharkhand', 'Manipur', 'Uttar Pradesh']
export const relationships = ['Mother', 'Father', 'Legal guardian', 'Grandparent', 'Sibling', 'Other']
export const photoChoices = ['Yes, show photo', 'No, hide photo']
export const genders = ['Male', 'Female', 'Other']
export const casteCategories = ['General', 'OBC', 'SC', 'ST', 'EWS']
export const districts = ['Nalanda', 'Patna', 'Gaya']
export const boards = ['CBSE', 'ICSE', 'State board']
export const schoolBoards = [...boards, 'Other']
// Input props for a board percentage.
export const percentageProps = { type: 'number', min: '0', max: '100', step: '0.01', required: true }
export const mediums = ['Hindi', 'English', 'Other']
export const schoolTypes = ['Government', 'Private', 'Aided']
export const costTypes = ['Books', 'Test series', 'Other']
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
  { label: 'Up to ₹1 lakh', min: 0, max: 100000 },
  { label: '₹1–2 lakh', min: 100000, max: 200000 },
  { label: '₹2–3 lakh', min: 200000, max: 300000 },
  { label: 'More than ₹3 lakh', min: 300001, max: Infinity },
]

// The number asked for depends on the kind of income proof.
export const incomeProofTypes = {
  'Income certificate': 'Certificate number',
  'Salary slip': 'Employer name',
  ITR: 'Acknowledgement number',
}

// Subjects in the monthly update. CUET uses the subjects the student picked in step 4.
export const examSubjects = {
  JEE: ['Physics', 'Chemistry', 'Mathematics'],
  NEET: ['Physics', 'Chemistry', 'Biology'],
}
