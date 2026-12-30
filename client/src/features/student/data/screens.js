import { statusBadges } from './statuses'

const applicationTitle = ({ application }) =>
  application ? `Application ${application.applicationNo}` : 'My application'
const statusBadge = ({ status }) => statusBadges[status]

// What the student layouts show around each screen, by its path under /student (see App.jsx).
// `title` is text or a function of the student. `step` is the application step, `item` is what a
// verifier has to ask for before it can change after submitting, `isExpired` marks every step as
// expired, `active` is the navigation label and `badge` is a function of the student.
const screens = {
  application: { title: 'My application' },
  'draft-expired': { title: 'My application', isExpired: true },
  consent: { title: 'Guardian and consent', step: 1, item: 'consent' },
  'about-you': { title: 'About you', step: 2, item: 'about' },
  school: { title: 'School and marks', step: 3, item: 'school' },
  'course-fee': { title: 'Exam, course and fee', step: 4, item: 'courseFee' },
  'request-institute': { title: 'Request institute', step: 4, item: 'courseFee' },
  documents: { title: 'Documents', step: 5 },
  'income-proof': { title: 'Income proof', step: 5, item: 'INCOME_PROOF' },
  story: { title: 'Your story', step: 6, item: 'story' },
  review: { title: 'Review', step: 7 },
  'info-requested': { title: applicationTitle, active: 'Application', badge: statusBadge },
  'not-approved': { title: applicationTitle, active: 'Application', badge: statusBadge },
  'change-exam': { title: 'Change exam', active: 'Exam and course' },
  home: { title: ({ about }) => `Hi ${about.firstName}`.trim(), active: 'Home', badge: statusBadge },
  progress: { title: 'Progress', active: 'Progress' },
  'monthly-update': { title: 'Monthly update', active: 'Progress' },
  'exam-result': { title: 'Exam result', active: 'Progress' },
  funding: { title: 'Funding', active: 'Funding' },
}

// "/student/about-you" → the entry for "about-you"
// Lower case, because the router matches paths in any case.
export const getScreen = (pathname) => screens[pathname.toLowerCase().split('/')[2]]
