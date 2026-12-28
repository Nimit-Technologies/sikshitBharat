const marksData = {
  header: {
    title: 'Marks',
    step: 'Step 7 of 12',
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
      { id: 4, label: 'Guardian details', status: 'done', statusLabel: 'Done' },
      { id: 5, label: 'Consent', status: 'done', statusLabel: 'Done' },
      { id: 6, label: 'School details', status: 'done', statusLabel: 'Done' },
      { id: 7, label: 'Marks', status: 'active' },
      { id: 8, label: 'Exam and course', status: 'pending' },
      { id: 9, label: 'Fee need', status: 'pending' },
      { id: 10, label: 'Documents', status: 'pending' },
      { id: 11, label: 'Your story', status: 'pending' },
      { id: 12, label: 'Review and submit', status: 'pending' },
    ],
  },

  form: {
    title: 'Your board exam results',
    description: "Enter marks as on your marksheet. You'll upload it in Documents.",

    class10: {
      title: 'Class 10',
      fields: {
        rollNumber: {
          label: 'Roll number',
          value: '21345678',
          placeholder: 'Enter roll number',
        },
        percentage: {
          label: 'Percentage',
          value: '78.4',
          placeholder: 'Enter percentage',
        },
        passedIn: {
          label: 'Passed in',
          value: 'Mar 2024',
          placeholder: 'e.g. Mar 2024',
        },
      },
      cgpaText: 'Have CGPA? Convert to %',
    },

    class12: {
      title: 'Class 12',
      badge: 'Droppers only',
      fields: {
        percentage: {
          label: 'Percentage',
          value: '',
          placeholder: 'Enter percentage',
        },
        passedIn: {
          label: 'Passed in',
          value: '',
          placeholder: 'e.g. Mar 2025',
        },
      },
    },

    eligibilityMessage: 'Meets the NEET threshold (70%).',

    buttons: {
      back: 'Back',
      continue: 'Save and continue',
    },
  },
}

export default marksData
