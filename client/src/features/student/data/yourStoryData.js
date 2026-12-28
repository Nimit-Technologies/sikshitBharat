const yourStoryData = {
  pageTitle: 'Your story',
  stepLabel: 'Step 11 of 12',

  form: {
    title: 'Tell sponsors your story',
    storyLabel: 'Your goal, your family, why this course',
    storyPlaceholder: 'Share your goal, family background and why this course matters to you.',
    initialStory:
      'I want to become a doctor and serve my village, where the nearest hospital is 30 km away. My mother farms our small plot and my father works in Surat.',
    maxLength: 500,

    photoConsent: {
      label: 'Show my photo to sponsors',
      guardianMessage: 'Under 18: your guardian approved this in consent.',
      defaultValue: true,
    },

    preview: {
      title: 'Sponsor sees',
      studentName: 'Ravi K.',
      studentDetails: 'Class 12 · Nalanda, Bihar · NEET',
      instituteDetails: 'Aim Academy',
      marks: '70–80%',
      needLabel: 'Need',
      amount: '₹55,000',
      remainingLabel: 'left',
      profileImage: '',
    },

    buttons: {
      back: 'Back',
      continue: 'Save and continue',
    },
  },
}

export default yourStoryData
