const examCourseData = {
  header: {
    title: 'Exam and course',
    step: 'Step 8 of 12',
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
    title: 'Choose your exam and coaching',

    exams: [
      { value: 'JEE', label: 'JEE' },
      { value: 'NEET', label: 'NEET' },
      { value: 'CUET', label: 'CUET' },
    ],

    search: {
      label: 'Search institute',
      placeholder: 'Search by institute or city',
      value: 'Patna',
    },

    institutes: [
      {
        id: 1,
        name: 'Aim Academy, Patna',
        exam: 'NEET',
        description: 'NEET 2-year classroom · Hindi/English · ₹60,000 in 3 instalments',
        status: 'Approved',
        batches: [
          {
            id: 1,
            name: 'Batch',
            duration: 'Apr 2027 – Mar 2028',
            location: 'Kankarbagh',
            seats: '12 seats left',
          },
          {
            id: 2,
            name: 'Batch',
            duration: 'Jun 2027 – May 2028',
            location: 'Boring Rd',
            seats: '30 seats',
          },
        ],
      },
    ],

    requestInstituteText: "Can't find your institute? Request it",

    buttons: {
      request: 'Request an institute',
      select: 'Select this batch',
    },
  },
}

export default examCourseData
