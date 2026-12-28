const consentData = {
  header: {
    title: 'Consent',
    step: 'Step 5 of 12',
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
      { id: 5, label: 'Consent', status: 'active' },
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
    title: "Your guardian's approval",

    information: {
      title: 'What we collect and why',
      description:
        'We collect your details, marks and documents to verify your need and match you with sponsors. Sponsors see only your first name, initial, district, class, exam, course and story. Data is kept as the law requires. Consent text v1.0',
    },

    otp: {
      label: 'OTP sent to Sunita Devi (+91 91234 56780)',
      length: 6,
      initialValues: ['2', '9', '', '', '', ''],
      status: 'OTP pending',
      resendText: 'Resend OTP',
    },

    signedForm: {
      title: 'Signed consent form',
      status: 'Not uploaded',
      description: 'Download, sign, then upload. PDF, JPG or PNG, up to 5 MB.',
      downloadButton: 'Download form',
      uploadButton: 'Upload signed',
      acceptedFormats: '.pdf,.jpg,.jpeg,.png',
      maxSize: 5,
    },

    buttons: {
      finishLater: 'Finish later',
      verify: 'Verify guardian OTP',
    },
  },
}

export default consentData
