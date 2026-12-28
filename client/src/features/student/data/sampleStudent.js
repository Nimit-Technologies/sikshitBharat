// Sample data from the "Student screens (desktop) v3" design.
// Replace with API data when the student endpoints are connected.

export const sampleDraft = {
  eligibility: {
    studentClass: 'Class 12',
    passingYear: '2026',
    exam: 'NEET',
    class10: '78.4',
    income: '₹1–2 lakh',
    state: 'Bihar',
    digilocker: true,
  },
  consent: {
    dateOfBirth: '12/03/2009',
    guardianFirstName: 'Sunita',
    guardianLastName: 'Devi',
    relationship: 'Mother',
    guardianMobile: '+91 91234 56780',
    photo: '',
    method: '',
    approvedOn: '',
  },
  about: {
    firstName: 'Ravi',
    lastName: 'Kumar',
    middleName: '',
    gender: 'Male',
    caste: 'OBC',
    alternateMobile: '',
    addressLine1: 'House 14, Ward 6',
    addressLine2: '',
    landmark: 'Near primary school',
    district: 'Nalanda',
    city: 'Bihar Sharif',
    pinCode: '803101',
    guardianEmail: '',
    guardianOccupation: 'Farmer',
    guardianAadhaar: '4821',
  },
  school: {
    class10Board: 'CBSE',
    class10Roll: '21345678',
    class10Cgpa: '',
    class10Passed: 'Mar 2025',
    class10Certificate: 'CBSE/2025/118734',
    class12Board: 'CBSE',
    class12Roll: '',
    class12Percentage: '',
    class12Passed: 'Mar 2026',
    name: 'Govt. Sr. Sec. School, Bihar Sharif',
    state: 'Bihar',
    district: 'Nalanda',
    city: 'Bihar Sharif',
    board: 'CBSE',
    medium: 'Hindi',
    type: 'Government',
    affiliation: '',
    roll: '',
    teacherName: '',
    teacherPhone: '',
  },
  courseFee: {
    cuetSubjects: [],
    courseId: 'target',
    batch: 'Jan 2027 – May 2027 · Kankarbagh · Classroom',
    costs: [
      { id: 1, type: 'Test series', amount: '5,000', proof: 'test_series_receipt.pdf' },
      { id: 2, type: '', amount: '', proof: '' },
    ],
    deductions: [
      { id: 1, label: 'Institute discount', amount: '6,000' },
      { id: 2, label: 'Other scholarship', amount: '' },
      { id: 3, label: 'Family contribution', amount: '4,000' },
    ],
    requestedInstitute: '',
  },
  documents: {
    isDigilockerFetched: false,
    files: {
      aadhaar: 'aadhaar_masked.jpg',
      income: 'income_certificate.jpg · 1.2 MB',
      photo: 'photo.jpg',
    },
    numbers: { aadhaar: '7314' },
    income: {
      type: 'Income certificate',
      number: 'BCCO/2026/118734',
      amount: '₹1,80,000',
      issueDate: '05/05/2026',
    },
  },
  story: {
    text: 'I want to become a doctor and serve my village, where the nearest hospital is 30 km away. My mother farms our small plot and my father works in Surat.',
  },
}

// Approved institutes per state. A state that is not listed has none yet.
export const approvedInstituteCount = { Bihar: 4 }

export const institute = {
  name: 'Aim Academy',
  city: 'Patna',
  state: 'Bihar',
  courses: [
    {
      id: 'target',
      name: '2027 Target',
      offer: '5 months · Hindi/English · ₹60,000 in 2 instalments',
      nextBatch: '2027 Target · Jan 2027',
      fee: 60000,
      instalments: 2,
    },
    {
      id: 'classroom',
      name: '2-year Classroom',
      offer: '₹1,10,000',
      nextBatch: '2-year · Apr 2027',
      fee: 110000,
      instalments: 2,
    },
  ],
  batches: [
    { label: 'Jan 2027 – May 2027 · Kankarbagh · Classroom', seats: '12 seats left' },
    { label: 'Feb 2027 – May 2027 · Boring Rd · Classroom', seats: '30 seats' },
  ],
}

// What the design shows already typed into the forms that start empty for a real student.
export const sampleForms = {
  consent: { otp: '29', typedName: 'Sunita Devi', hasGuardianAgreed: true, approvedOn: '20 Dec' },
  waitlistJoinedOn: '21 Dec 2026',
  instituteRequest: {
    instituteName: 'Vidya Classes',
    city: 'Gaya',
    district: 'Gaya',
    phone: '+91 94310 12345',
    contactPerson: 'Mr. Alok Sinha',
    courseName: 'NEET Target 2027',
    courseFee: '48,000',
    instalments: '2',
  },
  verifierReply: 'Uploaded the new certificate from the block office.',
  switchReason: 'I want to pursue engineering.',
  monthlyUpdate: {
    attendance: '88',
    tests: '4',
    averageScore: '72',
    rank: '34 / 210',
    remark: 'Improving in physics numericals',
    comment: '',
    Physics: '64',
    Chemistry: '75',
    Biology: '78',
  },
  examResult: {
    tookExam: 'Yes',
    score: '612 / AIR 18,420',
    qualified: 'Yes',
    college: 'Nalanda Medical College, Patna',
  },
}

export const applicationNumber = 'SB-2026-00142'
export const funding = { verifiedNeed: 55000, funded: 41000 }
