const guardianDetailsData = {
  header: {
    title: 'Guardian',
    step: 'Step 4 of 12',
    studentName: 'Ravi K.',
  },

  sidebar: {
    brand: 'Sikshit Bharat',
    applicationLabel: 'Application',
    academicYear: '2026-27',
    steps: [
      { id: 1, label: 'Personal details', status: 'done', statusLabel: 'Done' },
      { id: 2, label: 'Contact', status: 'done', statusLabel: 'Done' },
      { id: 3, label: 'Address', status: 'done', statusLabel: 'Done' },
      { id: 4, label: 'Guardian details', status: 'active' },
      { id: 5, label: 'Consent', status: 'pending' },
      { id: 6, label: 'School details', status: 'pending' },
      { id: 7, label: 'Marks', status: 'pending' },
      { id: 8, label: 'Exam and course', status: 'pending' },
      { id: 9, label: 'Fee need', status: 'pending' },
      { id: 10, label: 'Documents', status: 'pending' },
      { id: 11, label: 'Your story', status: 'pending' },
      { id: 12, label: 'Review and submit', status: 'pending' },
    ],
  },

  form: {
    title: 'Parent or guardian details',
    description: "We'll call your guardian during verification. If you're under 18 they approve by OTP.",

    fields: {
      firstName: {
        label: 'First name',
        value: 'Sunita',
        placeholder: 'Enter first name',
      },

      lastName: {
        label: 'Last name',
        value: 'Devi',
        placeholder: 'Enter last name',
      },

      relationship: {
        label: 'Relationship',
        value: 'Mother',
        placeholder: 'Select relationship',
        options: ['Mother', 'Father', 'Guardian', 'Brother', 'Sister', 'Other'],
      },

      mobile: {
        label: "Guardian's mobile",
        value: '+91 91234 56780',
        placeholder: 'Enter mobile number',
      },

      email: {
        label: 'Email (optional)',
        value: '',
        placeholder: 'Enter email address',
      },

      occupation: {
        label: 'Occupation (optional)',
        value: 'Farmer',
        placeholder: 'Enter occupation',
      },

      aadhaarLastFour: {
        label: 'Aadhaar last 4 (optional)',
        value: '4821',
        placeholder: 'Enter last 4 digits',
      },
    },

    buttons: {
      back: 'Back',
      continue: 'Save and continue',
    },
  },
}

export default guardianDetailsData
