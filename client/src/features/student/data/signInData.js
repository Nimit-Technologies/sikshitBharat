const signInData = {
  sidebar: {
    brand: 'Sikshit Bharat',
    title: 'Coaching for JEE, NEET and CUET, sponsored.',
    description:
      'Verified students are matched with sponsors. Fees are paid directly to your institute, never to you.',
    steps: [
      { id: 1, label: 'Apply and upload documents' },
      { id: 2, label: 'A verifier calls you and your guardian' },
      { id: 3, label: 'Get listed and funded' },
      { id: 4, label: 'Update your progress every month' },
    ],
  },

  header: {
    brand: 'Sikshit Bharat',
    title: 'Sign in',
  },

  form: {
    title: 'Enter your mobile number',
    description: "We'll send a 6-digit code by SMS. Use a number you'll keep for the next two years.",

    mobileLabel: 'Mobile number',
    countryCode: '+91',
    mobilePlaceholder: '98765 43210',

    termsText: 'I agree to the Terms and Privacy notice',

    sendOtpLabel: 'Send OTP',

    otpDescription: 'Enter the code sent to',
    otpLength: 6,

    expiryMessage: 'Code expires in',
    expiryTime: '4:32',

    resendLabel: 'Resend in',
    resendTime: '0:24',

    changeNumberLabel: 'Change number',
    verifyLabel: 'Verify and continue',

    validation: {
      mobileInvalid: 'Please enter a valid 10-digit mobile number.',
      termsRequired: 'Please agree to the Terms and Privacy notice.',
      otpInvalid: 'Please enter the complete 6-digit code.',
    },
  },
}

export default signInData
