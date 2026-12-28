const schoolDetailsData = {
  header: {
    title: 'School',
    step: 'Step 6 of 12',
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
      { id: 6, label: 'School details', status: 'active' },
      { id: 7, label: 'Marks', status: 'pending' },
      { id: 8, label: 'Exam and course', status: 'pending' },
      { id: 9, label: 'Fee need', status: 'pending' },
      { id: 10, label: 'Documents', status: 'pending' },
      { id: 11, label: 'Your story', status: 'pending' },
      { id: 12, label: 'Review and submit', status: 'pending' },
    ],
  },

  form: {
    title: 'Your school',
    description: 'Droppers: the school where you passed Class 12.',

    fields: {
      schoolName: {
        label: 'School name',
        value: 'Govt. Sr. Sec. School, Bihar Sharif',
        placeholder: 'Enter school name',
      },

      city: {
        label: 'City',
        value: 'Bihar Sharif',
        placeholder: 'Enter city',
      },

      district: {
        label: 'District',
        value: 'Nalanda',
        placeholder: 'Select district',
        options: ['Nalanda', 'Patna', 'Gaya', 'Muzaffarpur'],
      },

      board: {
        label: 'Board',
        value: 'CBSE',
        placeholder: 'Select board',
        options: ['CBSE', 'ICSE', 'BSEB', 'Other'],
      },

      medium: {
        label: 'Medium',
        value: 'Hindi',
        placeholder: 'Select medium',
        options: ['Hindi', 'English', 'Urdu', 'Other'],
      },

      schoolType: {
        label: 'School type',
        value: 'Government',
        options: ['Government', 'Private', 'Aided'],
      },
    },

    moreDetails: {
      title: 'More school details',
      status: 'Optional',
      description: 'Affiliation number · current roll number · teacher name and phone',

      fields: {
        affiliationNumber: {
          label: 'Affiliation number',
          value: '',
          placeholder: 'Enter affiliation number',
        },

        rollNumber: {
          label: 'Current roll number',
          value: '',
          placeholder: 'Enter roll number',
        },

        teacherName: {
          label: 'Teacher name',
          value: '',
          placeholder: 'Enter teacher name',
        },

        teacherPhone: {
          label: 'Teacher phone',
          value: '',
          placeholder: 'Enter teacher phone',
        },
      },
    },

    buttons: {
      back: 'Back',
      continue: 'Save and continue',
    },
  },
}

export default schoolDetailsData
