const requestInstituteData = {
  header: {
    title: 'Request institute',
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
      { id: 7, label: 'Marks', status: 'done', statusLabel: 'Done' },
      { id: 8, label: 'Exam and course', status: 'active' },
      { id: 9, label: 'Fee need', status: 'pending' },
      { id: 10, label: 'Documents', status: 'pending' },
      { id: 11, label: 'Your story', status: 'pending' },
      { id: 12, label: 'Review and submit', status: 'pending' },
    ],
  },

  form: {
    title: 'Request your institute',
    description:
      "We'll contact the institute and confirm the fee. No funds go to an institute until it is approved.",

    fields: {
      instituteName: {
        label: 'Institute name',
        value: 'Vidya Classes',
        placeholder: 'Enter institute name',
      },
      city: {
        label: 'City',
        value: 'Gaya',
        placeholder: 'Enter city',
      },
      courseName: {
        label: 'Course name',
        value: 'NEET Target 2028',
        placeholder: 'Enter course name',
      },
    },

    upload: {
      title: 'Upload fee receipt or brochure',
      description: 'PDF, JPG or PNG · up to 5 MB',
      accept: '.pdf,.jpg,.jpeg,.png',
    },

    notice: 'You can keep filling your application while we check.',

    buttons: {
      back: 'Back to catalogue',
      submit: 'Send request',
    },
  },
}

export default requestInstituteData
