import { applicationNumber } from './sampleStudent'

// What the student layouts show around each screen, by its path under /student (see App.jsx).
// `title` is text or a function of the student. `step` is the application step, `isExpired` marks
// every step as expired, `active` is the navigation label and `badge` sits in the top bar (also a function if it depends on the student).
const screens = {
  application: { title: 'My application' },
  'draft-expired': { title: 'My application', isExpired: true },
  consent: { title: 'Guardian and consent', step: 1 },
  'about-you': { title: 'About you', step: 2 },
  school: { title: 'School and marks', step: 3 },
  'course-fee': { title: 'Exam, course and fee', step: 4 },
  'request-institute': { title: 'Request institute', step: 4 },
  documents: { title: 'Documents', step: 5 },
  'income-proof': { title: 'Income proof', step: 5 },
  story: { title: 'Your story', step: 6 },
  review: { title: 'Review', step: 7 },
  'info-requested': {
    title: `Application ${applicationNumber}`,
    active: 'Application',
    badge: { tone: 'warning', label: 'Info requested' },
  },
  'not-approved': {
    title: `Application ${applicationNumber}`,
    active: 'Application',
    badge: { tone: 'danger', label: 'Not approved' },
  },
  'change-exam': { title: 'Change exam', active: 'Exam and course' },
  home: {
    title: ({ about }) => `Hi ${about.firstName}`.trim(),
    active: 'Home',
    badge: ({ completedSteps }) => completedSteps.includes(7) && { tone: 'success', label: 'Enrolled' },
  },
  progress: { title: 'Progress', active: 'Progress', badge: { tone: 'success', label: 'Active' } },
  'monthly-update': { title: 'April 2027 update', active: 'Progress' },
  'exam-result': { title: 'Exam result', active: 'Progress' },
  funding: { title: 'Funding', active: 'Funding' },
}

// "/student/about-you" → the entry for "about-you"
// Lower case, because the router matches paths in any case.
export const getScreen = (pathname) => screens[pathname.toLowerCase().split('/')[2]]
