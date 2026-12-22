const applicationHomeData = {
  header: {
    title: 'My application',
    academicYear: '2026-27',
    studentName: 'Ravi K.',
  },

  sidebar: {
    brand: 'Sikshit Bharat',
    applicationLabel: 'Application',
    academicYear: '2026-27',
  },

  page: {
    title: 'Your application for 2026-27',

    draftMessage: 'Draft saved automatically. Kept until 9 Jan 2027 (30 days).',

    steps: [
      {
        id: 1,
        name: 'Personal details',
        status: 'done',
        statusLabel: 'Done',
      },
      {
        id: 2,
        name: 'Contact',
        status: 'done',
        statusLabel: 'Done',
      },
      {
        id: 3,
        name: 'Address',
        status: 'done',
        statusLabel: 'Done',
      },
      {
        id: 4,
        name: 'Guardian details',
        status: 'done',
        statusLabel: 'Done',
      },
      {
        id: 5,
        name: 'Consent',
        status: 'waiting',
        statusLabel: 'Waiting for guardian',
      },
      {
        id: 6,
        name: 'School details',
        status: 'locked',
        statusLabel: 'Locked',
      },
      {
        id: 7,
        name: 'Marks',
        status: 'locked',
        statusLabel: 'Locked',
      },
      {
        id: 8,
        name: 'Exam and course',
        status: 'locked',
        statusLabel: 'Locked',
      },
      {
        id: 9,
        name: 'Fee need',
        status: 'locked',
        statusLabel: 'Locked',
      },
      {
        id: 10,
        name: 'Documents',
        status: 'locked',
        statusLabel: 'Locked',
      },
      {
        id: 11,
        name: 'Your story',
        status: 'locked',
        statusLabel: 'Locked',
      },
      {
        id: 12,
        name: 'Review and submit',
        status: 'locked',
        statusLabel: 'Locked',
      },
    ],

    footerNote: 'Steps 6–12 open once consent is done.',

    buttons: {
      saveAndExit: 'Save and exit',
      continue: 'Continue: Consent',
    },
  },
}

export default applicationHomeData
