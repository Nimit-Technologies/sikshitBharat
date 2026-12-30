// DUMMY DATA for the admin Overview. Status counts come from dummyStudents;
// the other numbers are placeholders until the server has these endpoints.
import { STUDENT_STATUSES, dummyStudents } from './dummyStudents'
import { getDummySponsorList } from './dummySponsors'

const STUDENTS_PATH = '/admin-dashboard/students'

// Sponsors card numbers, from the same data as the Sponsors page.
const sponsorList = getDummySponsorList()
const stillNeedFunds = sponsorList.filter((r) => r.remaining > 0).length
const pendingNotes = sponsorList.reduce((total, r) => total + r.pendingNotes, 0)

// One entry per status box in "Students by status".
export const statusCounts = STUDENT_STATUSES.map((status) => ({
  label: status,
  value: dummyStudents.filter((s) => s.status === status).length,
}))

export const pendingWorkCards = [
  {
    title: 'Applications waiting',
    action: { label: 'Open list', to: STUDENTS_PATH },
    stats: [
      { value: 5, label: 'Not yet assigned to a verifier' },
      { value: 3, label: 'Waiting for final decision' },
    ],
    description: 'Submitted applications not yet assigned, and recommendations waiting for the admin',
  },
  {
    title: 'Info requested',
    action: { label: 'Open list', to: STUDENTS_PATH },
    stats: [
      { value: 6, label: 'Sent back' },
      { value: 2, label: 'Replied' },
    ],
    description: 'Applications sent back to students, and how many have replied',
  },
  {
    title: 'Change requests',
    action: { label: 'Open list', to: '/admin-dashboard/change-requests' },
    stats: [{ value: 4, label: 'Exam switch requests' }],
    description: 'Waiting for approval',
  },
  {
    title: 'Missing progress',
    action: { label: 'Open list', to: '/admin-dashboard/progress-review' },
    stats: [{ value: 7, label: 'Active students' }],
    description: 'No monthly update by the 7th',
  },
  {
    title: 'Sponsors',
    action: { label: 'Open list', to: '/admin-dashboard/sponsors' },
    stats: [
      { value: stillNeedFunds, label: 'Students still need funds' },
      { value: pendingNotes, label: 'Thank-you notes to moderate' },
    ],
    description: 'Verified students not fully funded, and notes waiting for approval',
  },
]
