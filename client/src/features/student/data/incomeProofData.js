const incomeProofData = {
  pageTitle: 'Income proof',

  form: {
    title: 'Upload income proof',
    description: 'Make sure the whole page is visible and readable.',

    upload: {
      title: 'Take a photo or choose a file',
      description: 'PDF, JPG or PNG · up to 5 MB',
      accept: '.pdf,.jpg,.jpeg,.png',
    },

    proofType: {
      label: 'Proof type',
      options: [
        { label: 'Income certificate', value: 'income-certificate' },
        { label: 'Salary slip', value: 'salary-slip' },
        { label: 'ITR', value: 'itr' },
      ],
    },

    fields: {
      certificateNumber: {
        label: 'Certificate number',
        placeholder: 'Enter certificate number',
        defaultValue: 'BCCO/2026/118734',
      },
      annualIncome: {
        label: 'Annual income',
        placeholder: 'Enter annual income',
        defaultValue: '180000',
      },
      issueDate: {
        label: 'Issue date',
        placeholder: 'DD/MM/YYYY',
        defaultValue: '2026-05-05',
      },
    },

    buttons: {
      save: 'Save document',
      cancel: 'Cancel',
    },
  },
}

export default incomeProofData
