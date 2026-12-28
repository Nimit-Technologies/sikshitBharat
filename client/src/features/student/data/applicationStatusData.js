const applicationStatusData = {
  pageTitle: 'Application SB-2026-00142',
  studentName: 'Ravi K.',

  sidebar: {
    brand: 'Sikshit Bharat',
    items: [
      { id: 'home', label: 'Home', path: '/student/home' },
      { id: 'application', label: 'Application', path: '/student/application-status', active: true },
      { id: 'profile', label: 'Profile', path: '/student/profile' },
      { id: 'education', label: 'Education', path: '/student/school' },
      { id: 'exam', label: 'Exam and course', path: '/student/exam-course' },
      { id: 'fee', label: 'Fee need', path: '/student/fee-need' },
      { id: 'documents', label: 'Documents', path: '/student/documents' },
      { id: 'progress', label: 'Progress', path: '/student/progress' },
      { id: 'sponsors', label: 'Sponsors', path: '/student/sponsors' },
    ],
    logoutLabel: 'Log out',
  },

  form: {
    title: 'More information needed',

    timeline: [
      { id: 1, label: 'Submitted', date: '10 Dec' },
      { id: 2, label: 'Assigned to verifier', date: '11 Dec' },
      { id: 3, label: 'Info requested', date: 'Now', active: true },
    ],

    progressText: 'Approved → Listed → Funded → Enrolled',

    verifierMessage: {
      label: 'Verifier message:',
      message: 'Your income certificate has expired. Please upload one issued after April 2026.',
    },

    reply: {
      label: 'Your reply',
      placeholder: 'Write your reply here...',
      defaultValue: 'Uploaded the new certificate from the block office.',
    },

    document: {
      name: 'Income certificate',
      action: 'Fix now',
      path: '/student/income-proof',
    },

    buttons: {
      view: 'View my application',
      resubmit: 'Fix and resubmit',
    },
  },
}

export default applicationStatusData
