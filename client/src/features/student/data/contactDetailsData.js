const contactDetailsData = {
  header: {
    title: 'Contact',
    step: 'Step 2 of 12',
    studentName: 'Ravi K.',
  },

  sidebar: {
    brand: 'Sikshit Bharat',
    applicationLabel: 'Application',
    academicYear: '2026-27',
    steps: [
      {
        id: 1,
        label: 'Personal details',
        status: 'done',
        statusLabel: 'Done',
      },
      {
        id: 2,
        label: 'Contact',
        status: 'active',
        statusLabel: '',
      },
      { id: 3, label: 'Address', status: 'pending' },
      { id: 4, label: 'Guardian details', status: 'pending' },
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
    title: 'How can we reach you?',
    privacyNote: 'Never shown to sponsors',

    fields: {
      mobile: {
        label: 'Mobile number',
        value: '+91 98765 43210',
        status: 'Verified',
        readOnly: true,
      },

      alternateMobile: {
        label: 'Alternate mobile (optional)',
        value: '',
        placeholder: '10-digit number',
      },

      email: {
        label: 'Email (optional)',
        value: 'ravi.k@example.com',
        placeholder: 'Enter email address',
      },
    },

    emailVerification: {
      status: 'Not verified',
      action: 'Send verification link',
    },

    buttons: {
      back: 'Back',
      continue: 'Save and continue',
    },
  },
}

export default contactDetailsData
