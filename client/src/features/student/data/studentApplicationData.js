const studentApplicationData = {
  sidebar: {
    brand: 'Sikshit Bharat',

    title: 'Coaching for JEE, NEET and CUET, sponsored.',

    description:
      'Verified students are matched with sponsors. Fees are paid directly to your institute, never to you.',

    steps: [
      {
        id: 1,
        label: 'Apply and upload documents',
      },
      {
        id: 2,
        label: 'A verifier calls you and your guardian',
      },
      {
        id: 3,
        label: 'Get listed and funded',
      },
      {
        id: 4,
        label: 'Update your progress every month',
      },
    ],
  },

  header: {
    brand: 'Sikshit Bharat',
    title: 'Welcome',
    loginLabel: 'Log in',
  },

  form: {
    title: 'Get your coaching fees sponsored',

    description:
      'For Class 11, Class 12 and droppers preparing for JEE, NEET or CUET. Family income up to ₹3 lakh a year and Class 10 marks of 60% or more.',

    classLabel: 'Your class',

    classOptions: [
      { label: 'Class 11', value: 'class11' },
      { label: 'Class 12', value: 'class12' },
      { label: 'Dropper', value: 'dropper' },
    ],

    examLabel: 'Target exam',

    examOptions: [
      { label: 'JEE', value: 'jee' },
      { label: 'NEET', value: 'neet' },
      { label: 'CUET', value: 'cuet' },
    ],

    incomeLabel: 'Family income',

    incomeOptions: [
      { label: 'Below ₹1 lakh', value: 'below-1-lakh' },
      { label: '₹1–2 lakh', value: '1-2-lakh' },
      { label: '₹2–3 lakh', value: '2-3-lakh' },
      { label: 'Above ₹3 lakh', value: 'above-3-lakh' },
    ],

    percentageLabel: 'Class 10 %',

    percentagePlaceholder: 'Enter percentage',

    documentsTitle: 'Keep these ready',

    documentsDescription:
      "Class 10 marksheet · masked Aadhaar · income certificate · school ID · bonafide certificate · photo · guardian's mobile",

    eligibilityMessage: 'A verifier will confirm your details after you apply.',

    submitLabel: 'Start my application',

    loginMessage: 'I already have an account',
  },
}

export default studentApplicationData
