import Profile from '@/features/admin/pages/student/studentList/profile/Profile'
import GuardianAndConsent from '@/features/admin/pages/student/studentList/guardianAndConsent/GuardianAndConsent'
import Application from '@/features/admin/pages/student/studentList/application/Application'
import Education from '@/features/admin/pages/student/studentList/education/Education'
import ExamAndCourse from '@/features/admin/pages/student/studentList/examAndCourse/ExamAndCourse'
import FeeNeed from '@/features/admin/pages/student/studentList/FeeNeed/FeeNeed'
import Documents from '@/features/admin/pages/student/studentList/documents/Documents'
import History from '@/features/admin/pages/student/studentList/history/History'

// Tabs of the student profile page.
//   content      the tab's component (gets `student` and `tabNumber`); tabs without one are not built yet
//   actionLabel  button at the top right of the default tab heading
//   ownHeader    true if the tab draws its own heading, so the page skips the default one
export const TABS = [
  { key: 'profile', label: 'Profile', content: Profile, ownHeader: true },
  { key: 'guardian', label: 'Guardian and consent', content: GuardianAndConsent, ownHeader: true },
  { key: 'application', label: 'Application', content: Application, ownHeader: true },
  { key: 'education', label: 'Education', content: Education, ownHeader: true },
  { key: 'exam', label: 'Exam and course', content: ExamAndCourse, ownHeader: true },
  { key: 'fee', label: 'Fee need', content: FeeNeed, ownHeader: true },
  { key: 'documents', label: 'Documents', content: Documents, ownHeader: true },
  { key: 'history', label: 'History', content: History, ownHeader: true },
]
