import images from '../assets/images.js'

const landingPageData = {
  // Header Data
  header: {
    logo: {
      title: 'Sikshit Bharat',
      tagline: 'Empowering Dreams Through Education.',
    },

    navigation: [
      { label: 'Home', href: '/#home' },
      { label: 'About Us', href: '/#our-purpose' },
      { label: 'How It Works', href: '/#how-it-works' },
      { label: 'Students', href: '/#student-stories' },
      { label: 'Donors', href: '/#support-ways' },
      { label: 'Impact', href: '/#impact' },
      { label: 'Testimonials', href: '/#testimonials' },
      { label: 'FAQs', href: '/#faq' },
    ],

    cta: {
      label: 'Get Started',
      href: '/student',
    },

    // Replaces the button above once signed in.
    dashboard: {
      label: 'My Dashboard',
      href: '/student/home',
    },
  },

  // Hero Data
  hero: {
    id: 'home',
    eyebrow: 'STUDENT SPONSORSHIP PLATFORM',
    title: 'Every Dream Deserves a Chance to',
    highlight: 'Shine.',
    description:
      'Connecting deserving students with individuals and organizations who believe that financial barriers should never limit the power of education.',
    image: images.studentsClassroom,

    primaryButton: {
      label: 'Apply for Sponsorship',
      href: '/student/eligibility',
    },

    secondaryButton: {
      label: 'Support a Student',
      href: '#support-ways',
    },

    trustPoints: ['Verified applications', 'Transparent giving', 'Brighter futures'],

    floatingCard: {
      subtitle: 'Big dreams. Real possibilities.',
      title: 'Your Future Starts Here',
      exams: 'JEE  ·  NEET  ·  CUET',
    },
  },

  // Feature Strip Data
  featureStrip: {
    id: 'platform-features',

    features: [
      {
        icon: 'education',
        title: 'Education without barriers',
        description: 'A chance for deserving students',
      },
      {
        icon: 'sponsorship',
        title: 'Purposeful sponsorship',
        description: 'Individuals & organizations',
      },
      {
        icon: 'approval',
        title: 'A structured approval process',
        description: 'Verification to institute payment',
      },
      {
        icon: 'future',
        title: 'Built for brighter futures',
        description: 'Opportunity through education',
      },
    ],
  },

  // Purpose Data
  purpose: {
    id: 'our-purpose',

    eyebrow: 'Our Purpose',

    title: 'Education Can Change Every Tomorrow.',

    description:
      'Sikshit Bharat connects financially disadvantaged students with generous individuals and organizations to make quality education and competitive exam preparation more accessible.',

    image: images.purposeStudents,

    imageAlt: 'Students studying together in a library',

    imageCard: {
      title: 'A little support.',
      description: 'A world of possibility.',
    },

    points: [
      {
        title: 'Our Mission',
        description: 'To bring deserving students closer to the education they aspire to.',
      },
      {
        title: 'Our Vision',
        description: 'A future where potential, not financial circumstance, defines opportunity.',
      },
    ],

    highlight: 'Equal opportunities. Support for deserving students.',

    button: {
      label: 'Learn More',
      href: '#how-it-works',
    },
  },

  // Participation Data
  participation: {
    id: 'who-can-be-a-part',

    eyebrow: 'Who Can Be a Part?',

    title: 'Together, We Can Make Education Accessible.',

    description: 'Different journeys. One shared belief in the power of education.',

    participants: [
      {
        icon: 'students',
        title: 'Students',
        description: 'Apply for educational sponsorship and track your application and progress.',
        buttonLabel: 'Apply Now',
        href: '/student/eligibility',
        background: 'white',
      },
      {
        icon: 'donors',
        title: 'Individual Donors',
        description: 'Help deserving students continue their educational journey.',
        buttonLabel: 'Become a Donor',
        href: '#support-ways',
        background: 'sage',
      },
      {
        icon: 'companies',
        title: 'Companies',
        description: 'Support education through structured CSR contributions.',
        buttonLabel: 'Partner With Us',
        href: '#support-ways',
        background: 'ivory',
      },
      {
        icon: 'trusts',
        title: 'NGOs & Trusts',
        description: 'Join hands to make educational sponsorship more accessible.',
        buttonLabel: 'Get Involved',
        href: '#support-ways',
        background: 'white',
      },
    ],

    note: 'MP/MLA donors are also welcome to participate through the donor journey.',
  },

  // Journey Data
  journey: {
    id: 'how-it-works',

    eyebrow: 'How It Works',

    title: 'A Simple Journey. A Meaningful Impact.',

    description:
      'Carefully considered at every step, from a student’s first application to their next milestone.',

    steps: [
      {
        number: '01',
        title: 'Student registration',
        description: 'Create an account with mobile OTP and share your details.',
      },
      {
        number: '02',
        title: 'Application & documents',
        description: 'Complete your application and submit required documents.',
      },
      {
        number: '03',
        title: 'Verifier review',
        description: 'Identity, education, income proof and eligibility are reviewed.',
      },
      {
        number: '04',
        title: 'Admin approval',
        description: 'The Admin makes the final application approval decision.',
      },
      {
        number: '05',
        title: 'Donor sponsorship',
        description: 'Donors support a student, a group or the general fund.',
      },
      {
        number: '06',
        title: 'Disbursement & progress',
        description: 'Finance and trustees approve institute payments; progress is tracked.',
      },
    ],
  },

  // Aspirations Data
  aspirations: {
    id: 'aspirations',

    eyebrow: 'Aspirations We Support',

    title: 'Supporting Aspirations, One Goal at a Time.',

    note: 'For Class 11, Class 12 & Dropper students',

    programs: [
      {
        icon: 'jee',
        title: 'JEE',
        subtitle: 'Engineering Aspirants',
        description: 'For the minds that will build tomorrow.',
        classes: ['Class 11', 'Class 12', 'Dropper'],
        href: '/student/eligibility',
      },
      {
        icon: 'neet',
        title: 'NEET',
        subtitle: 'Medical Aspirants',
        description: 'For the hearts that will care for others.',
        classes: ['Class 11', 'Class 12', 'Dropper'],
        href: '/student/eligibility',
      },
      {
        icon: 'cuet',
        title: 'CUET',
        subtitle: 'University Entrance Aspirants',
        description: 'For the dreams that deserve to go further.',
        classes: ['Class 11', 'Class 12', 'Dropper'],
        href: '/student/eligibility',
      },
    ],
  },

  // Student Stories Data
  studentStories: {
    id: 'student-stories',

    eyebrow: 'Student Stories',

    title: 'Meet the Dreams We Believe In.',

    description: 'Behind every application is a student with a future worth supporting.',

    button: {
      label: 'Student Eligibility',
      href: '/student/eligibility',
    },

    emptyState: {
      title: 'Their next chapter is coming.',

      description:
        'Approved student stories will appear here as the platform grows. We share only verified details, and photographs only with consent.',

      privacyMessage: 'Student privacy comes first',
    },
  },

  // Support Ways Data
  supportWays: {
    id: 'support-ways',

    eyebrow: 'Ways to Support',

    title: 'Your Support Can Open New Doors.',

    description:
      'Give in a way that feels right for you. Every act of support begins with a belief in someone’s future.',

    supportOptions: [
      {
        icon: 'heart',
        title: 'Individual Sponsorship',
        description: 'Support one deserving student.',
      },
      {
        icon: 'handHeart',
        title: 'Partial Sponsorship',
        description: 'Contribute towards educational expenses.',
        amount: 'From ₹1,000',
      },
      {
        icon: 'users',
        title: 'Group Sponsorship',
        description: 'Help a group of students move forward.',
      },
      {
        icon: 'wallet',
        title: 'General Fund',
        description: 'Contribute to the general education fund.',
      },
      {
        icon: 'handshake',
        title: 'Monthly Giving',
        description: 'Make education a recurring commitment.',
      },
    ],

    button: {
      label: 'Explore Giving Options',
      href: '#faq',
    },

    paymentText: 'Payment methods in the full platform: UPI · Debit/Credit Cards · Net Banking · Wallets',
  },

  // Transparency Data
  transparency: {
    id: 'transparency',

    eyebrow: 'Transparency & Trust',

    title: 'Every Contribution Deserves Transparency.',

    description:
      'Responsible giving is more than a promise. Donations, allocations and institute transfers follow a structured, traceable process.',

    trustMessage: 'Recorded in a ledger. Reviewed at every stage.',

    steps: [
      {
        number: '01',
        title: 'Donation & allocation records',
        description: 'Donation and transaction records give visibility into fund allocation.',
      },
      {
        number: '02',
        title: 'Institute requests & finance review',
        description: 'Payment requests and invoices are checked by finance.',
      },
      {
        number: '03',
        title: 'Trustee approval & institute transfer',
        description: 'Trustees approve payments before funds reach the institute.',
      },
      {
        number: '04',
        title: 'Progress & sponsorship certificates',
        description: 'Student progress, donation and sponsorship certificates complete the journey.',
      },
    ],
  },

  // Impact Data
  impact: {
    id: 'impact',

    eyebrow: 'Our Impact',

    title: 'Small Contributions. Meaningful Futures.',

    description:
      'An opportunity to learn can change the direction of a life. We’re building a community that makes those opportunities possible.',

    highlightText: 'Potential is everywhere. Opportunity should be, too.',

    supportingText: 'Verified impact figures will be shared as the platform begins supporting students.',

    image: images.studentsClassroom,

    imageAlt: 'Students studying together in a classroom',

    button: {
      label: 'View Impact Commitment',
      href: '#transparency',
    },

    imageCard: {
      title: 'Impact you can believe in.',
      description: 'Only verified outcomes. Never invented numbers.',
    },
  },

  // Testimonials Data
  testimonials: {
    id: 'testimonials',

    eyebrow: 'Stories of Hope',

    title: 'Real Voices. Meaningful Journeys.',

    testimonials: [
      {
        id: 1,
        title: 'Stories coming soon.',
        description: 'Verified voices from our community will be shared here with permission.',
        category: 'Student Experience',
      },
      {
        id: 2,
        title: 'Stories coming soon.',
        description: 'Verified voices from our community will be shared here with permission.',
        category: 'Donor Experience',
      },
      {
        id: 3,
        title: 'Stories coming soon.',
        description: 'Verified voices from our community will be shared here with permission.',
        category: 'CSR Partner Experience',
      },
    ],
  },

  // FAQ Data
  faq: {
    id: 'faq',

    eyebrow: 'A Little Clarity',

    title: 'Questions? We’re Here to Help.',

    description:
      'Everything you need to know about taking the next step, whether you’re a student or a supporter.',

    bottomMessage: 'A shared purpose. A thoughtful process.',

    questions: [
      {
        question: 'Who can apply for sponsorship?',
        answer:
          'Financially disadvantaged students preparing for JEE, NEET or CUET can apply, subject to eligibility verification and final Admin approval. Students under 18 require guardian consent.',
      },
      {
        question: 'Which examinations are supported?',
        answer:
          'Sikshit Bharat supports JEE for engineering aspirants, NEET for medical aspirants and CUET for university entrance aspirants.',
      },
      {
        question: 'Which classes are eligible?',
        answer: 'The supported student categories are Class 11, Class 12 and Dropper.',
      },
      {
        question: 'What documents are required?',
        answer:
          'Identity proof, educational records and income proof are reviewed. The complete document checklist will be provided in the application process. Students under 18 must complete the guardian consent process.',
      },
      {
        question: 'How does application verification work?',
        answer:
          'An assigned verifier reviews identity, educational records, income proof and eligibility, then provides a recommendation. The Admin makes the final approval decision.',
      },
      {
        question: 'What is the role of the Admin?',
        answer:
          'The Admin has final authority to approve student applications after verifier review. A verifier recommendation is not a final approval.',
      },
      {
        question: 'How can individuals or companies donate?',
        answer:
          'Individuals, companies, NGOs and trusts, and MP/MLA donors can participate. Options include individual, partial and group sponsorship, the general education fund and monthly giving. Secure payments will be available in the full application workflow.',
      },
      {
        question: 'What is partial sponsorship?',
        answer:
          'Partial sponsorship contributes towards a student’s educational expenses without funding the entire amount. The minimum partial contribution is ₹1,000.',
      },
      {
        question: 'How does monthly giving work?',
        answer:
          'Monthly giving is a recurring contribution option. Its registration and payment details will be provided in the secure donor workflow; no recurring payment is set up on this page.',
      },
      {
        question: 'How are institute payments approved?',
        answer:
          'Institute payment requests and invoices are reviewed by finance, followed by trustee approval before funds are transferred to the institute. Transactions are tracked in a ledger.',
      },
      {
        question: 'How can donors track their sponsored students?',
        answer:
          'The full donor account workflow will provide sponsorship records, fund allocation visibility and approved student progress updates, while respecting student privacy.',
      },
    ],
  },

  // CTA Data
  cta: {
    id: 'final-cta',

    eyebrowIcon: 'sparkles',

    title: 'Be the Reason Someone’s Dream Moves Forward.',

    description:
      'Join hands with Sikshit Bharat to create more educational opportunities and build a brighter future.',

    buttons: [
      {
        label: 'Apply for Sponsorship',
        href: '/student/eligibility',
        variant: 'primary',
        icon: 'arrow',
      },
      {
        label: 'Become a Donor',
        href: '#support-ways',
        variant: 'secondary',
        icon: 'heart',
      },
    ],
  },

  // Footer Data
  footer: {
    logo: {
      title: 'Sikshit Bharat',
      tagline: 'Empowering Dreams Through Education.',
    },

    description:
      'Connecting deserving students with opportunities to pursue quality education and build a brighter future.',

    mission: 'Equal opportunities. Brighter futures.',

    columns: [
      {
        title: 'Explore',
        links: [
          { label: 'Home', href: '/#home' },
          { label: 'About Us', href: '/#our-purpose' },
          { label: 'How It Works', href: '/#how-it-works' },
          { label: 'Our Impact', href: '/#impact' },
        ],
      },
      {
        title: 'Get Involved',
        links: [
          { label: 'Students', href: '/#student-stories' },
          { label: 'Become a Donor', href: '/#support-ways' },
          { label: 'Companies', href: '/#who-can-be-a-part' },
          { label: 'NGOs & Trusts', href: '/#who-can-be-a-part' },
        ],
      },
      {
        title: 'Resources',
        links: [
          { label: 'Testimonials', href: '/#testimonials' },
          { label: 'FAQs', href: '/#faq' },
          { label: 'Transparency', href: '/#transparency' },
        ],
      },
      {
        title: 'Get Started',
        links: [
          { label: 'Apply for Sponsorship', href: '/student/eligibility' },
          { label: 'Support a Student', href: '/#support-ways' },
        ],
      },
    ],

    copyright: '© 2026 Sikshit Bharat. All rights reserved.',

    bottomLinks: [
      { label: 'Privacy Policy', href: '/privacy-policy' },
      { label: 'Terms & Conditions', href: '/terms' },
    ],

    backToTop: 'Back to top',
  },
}

export default landingPageData
