const documentsData = {
  pageTitle: 'Documents',
  stepLabel: 'Step 10 of 12',

  form: {
    title: 'Upload your documents',
    description: 'PDF, JPG or PNG, up to 5 MB. Aadhaar must be masked.',

    documents: [
      {
        id: 1,
        name: 'Income certificate',
        status: 'Rejected',
        reason: '"Certificate is expired, upload one issued after Apr 2026."',
      },
      {
        id: 2,
        name: 'Class 10 marksheet',
        status: 'Uploaded',
      },
      {
        id: 3,
        name: 'Masked Aadhaar',
        status: 'Uploaded',
      },
      {
        id: 4,
        name: 'School ID card',
        status: 'Missing',
      },
      {
        id: 5,
        name: 'Bonafide certificate',
        status: 'Missing',
      },
      {
        id: 6,
        name: 'Photo',
        status: 'Uploaded',
      },
      {
        id: 7,
        name: 'Guardian consent form',
        status: 'Uploaded',
      },
      {
        id: 8,
        name: 'Caste certificate',
        status: 'Optional',
      },
    ],

    buttons: {
      continue: 'Continue',
      fetch: 'Fetch from DigiLocker',
      back: 'Back',
      missing: 'missing',
    },
  },
}

export default documentsData
