const addressDetailsData = {
  header: {
    title: 'Address',
    step: 'Step 3 of 12',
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
        status: 'done',
        statusLabel: 'Done',
      },
      {
        id: 3,
        label: 'Address',
        status: 'active',
        statusLabel: '',
      },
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
    title: 'Where do you live?',
    description: 'Only your state and district are shown to sponsors.',

    fields: {
      addressLine1: {
        label: 'Address line 1',
        value: 'House 14, Ward 6',
        placeholder: 'Enter house number and street',
      },

      addressLine2: {
        label: 'Address line 2 (optional)',
        value: '',
        placeholder: 'Enter additional address',
      },

      landmark: {
        label: 'Landmark (optional)',
        value: 'Near primary school',
        placeholder: 'Enter nearby landmark',
      },

      city: {
        label: 'City / town / village',
        value: 'Bihar Sharif',
        placeholder: 'Enter city, town or village',
      },

      pinCode: {
        label: 'PIN code',
        value: '803101',
        placeholder: '6-digit PIN code',
      },

      state: {
        label: 'State',
        value: 'Bihar',
        placeholder: 'Select state',
        options: ['Bihar', 'Uttar Pradesh', 'Jharkhand', 'West Bengal', 'Delhi'],
      },

      district: {
        label: 'District',
        value: 'Nalanda',
        placeholder: 'Select district',
        options: ['Nalanda', 'Patna', 'Gaya', 'Muzaffarpur'],
      },

      country: {
        label: 'Country',
        value: 'India',
        placeholder: 'Enter country',
      },
    },

    buttons: {
      back: 'Back',
      continue: 'Save and continue',
    },
  },
}

export default addressDetailsData
