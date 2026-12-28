const personalDetailsData = {
  header: {
    title: 'Personal details',
    step: 'Step 1 of 12',
    studentName: 'Ravi K.',
  },

  sidebar: {
    brand: 'Sikshit Bharat',
    applicationLabel: 'Application',
    academicYear: '2026-27',
    steps: [
      'Personal details',
      'Contact',
      'Address',
      'Guardian details',
      'Consent',
      'School details',
      'Marks',
      'Exam and course',
      'Fee need',
      'Documents',
      'Your story',
      'Review and submit',
    ],
  },

  form: {
    title: 'Tell us about yourself',
    description: 'Use your name and date of birth exactly as on your Class 10 certificate.',

    fields: {
      firstName: {
        label: 'First name',
        value: 'Ravi',
        placeholder: 'Enter first name',
      },
      lastName: {
        label: 'Last name',
        value: 'Kumar',
        placeholder: 'Enter last name',
      },
      middleName: {
        label: 'Middle name (optional)',
        value: '',
        placeholder: 'Enter middle name',
      },
      gender: {
        label: 'Gender',
        value: 'Male',
        options: ['Male', 'Female', 'Other'],
      },
      dateOfBirth: {
        label: 'Date of birth',
        value: '12/03/2009',
        placeholder: 'DD/MM/YYYY',
      },
      studentType: {
        label: 'Student type',
        value: 'Class 12',
        options: ['Class 11', 'Class 12', 'Dropper'],
      },
      casteCategory: {
        label: 'Caste category (optional)',
        value: 'OBC',
        options: ['General', 'OBC', 'SC', 'ST', 'Other'],
      },
      familyIncome: {
        label: 'Family income',
        value: '₹1–2 lakh',
        options: ['Below ₹1 lakh', '₹1–2 lakh', '₹2–3 lakh', '₹3–5 lakh', 'Above ₹5 lakh'],
      },
    },

    eligibilityMessage: 'You are under 18. Your parent or guardian will approve your application by OTP.',

    buttons: {
      continue: 'Save and continue',
      saveDraft: 'Save draft and exit',
    },
  },
}

export default personalDetailsData
