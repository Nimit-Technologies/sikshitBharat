const reviewSubmitData = {
  pageTitle: 'Review',
  stepLabel: 'Step 12 of 12',

  form: {
    title: 'Review your application',
    description: "After you submit you can't edit until a verifier asks for changes.",

    sections: [
      {
        id: 'personal',
        title: 'Personal details',
        description: 'Ravi Kumar · 12 Mar 2009 · Class 12',
        editPath: '/student/personal-details',
        editLabel: 'Edit',
      },
      {
        id: 'guardian',
        title: 'Guardian and consent',
        description: 'Sunita Devi (Mother) · OTP verified',
        editPath: '/student/guardian',
        editLabel: 'Edit',
      },
      {
        id: 'education',
        title: 'Education',
        description: 'CBSE · Class 10: 78.4%',
        editPath: '/student/marks',
        editLabel: 'Edit',
      },
      {
        id: 'course',
        title: 'Course and fee need',
        description: 'NEET · Aim Academy · ₹55,000',
        editPath: '/student/fee-need',
        editLabel: 'Edit',
      },
      {
        id: 'documents',
        title: 'Documents',
        completed: 7,
        total: 7,
      },
    ],

    confirmation: {
      label: 'I confirm all information is true.',
      required: true,
    },

    buttons: {
      save: 'Save and exit',
      submit: 'Submit application',
    },
  },
}

export default reviewSubmitData
