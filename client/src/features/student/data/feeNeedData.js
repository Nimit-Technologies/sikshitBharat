const feeNeedData = {
  pageTitle: 'Fee need',
  stepLabel: 'Step 9 of 12',

  title: 'How much support do you need?',
  description: 'Add each cost with proof. A verifier confirms the final amount with the institute.',

  costs: {
    title: 'Costs',
    addButton: '+ Add another cost',
    options: [
      { label: 'Course fee', value: 'course-fee' },
      { label: 'Test series', value: 'test-series' },
      { label: 'Study material', value: 'study-material' },
      { label: 'Other expenses', value: 'other-expenses' },
    ],
    initialItems: [
      {
        id: 1,
        type: 'course-fee',
        amount: '60000',
      },
      {
        id: 2,
        type: 'test-series',
        amount: '5000',
      },
    ],
    amountPlaceholder: 'Enter amount',
  },

  deductions: {
    title: 'Deductions',
    items: [
      {
        id: 1,
        label: 'Institute discount',
        amount: 6000,
      },
      {
        id: 2,
        label: 'Family contribution',
        amount: 4000,
      },
    ],
  },

  total: {
    label: 'Total need',
    currency: '₹',
  },

  document: {
    label: 'Fee letter',
    fileName: 'aim_fee_letter.pdf',
    status: 'Uploaded',
  },

  buttons: {
    back: 'Back',
    continue: 'Save and continue',
  },
}

export default feeNeedData
