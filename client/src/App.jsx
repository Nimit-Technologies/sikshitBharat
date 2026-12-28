import { Route, Routes } from 'react-router-dom'
import Home from '@/pages/Home'
import NotFound from '@/pages/NotFound'
import ScrollToTop from '@/shared/components/layout/scrollToTop'
import AuthLayout from '@/features/student/components/layout/authLayout'
import DashboardLayout from '@/features/student/components/layout/dashboardLayout'
import ApplicationLayout from '@/features/student/application/components/applicationLayout'
import Welcome from '@/features/student/eligibility/pages/Welcome'
import Eligibility from '@/features/student/eligibility/pages/Eligibility'
import NotEligible from '@/features/student/eligibility/pages/NotEligible'
import NoInstitute from '@/features/student/eligibility/pages/NoInstitute'
import StudentSignIn from '@/features/student/eligibility/pages/StudentSignIn'
import StudentVerifyMobile from '@/features/student/eligibility/pages/StudentVerifyMobile'
import Waitlist from '@/features/student/eligibility/pages/Waitlist'
import MyApplication from '@/features/student/application/pages/MyApplication'
import DraftExpired from '@/features/student/application/pages/DraftExpired'
import Consent from '@/features/student/application/steps/Consent'
import AboutYou from '@/features/student/application/steps/AboutYou'
import School from '@/features/student/application/steps/School'
import CourseFee from '@/features/student/application/steps/CourseFee'
import RequestInstitute from '@/features/student/application/pages/RequestInstitute'
import Documents from '@/features/student/application/steps/Documents'
import IncomeProof from '@/features/student/application/pages/IncomeProof'
import Story from '@/features/student/application/steps/Story'
import Review from '@/features/student/application/steps/Review'
import InfoRequested from '@/features/student/application/pages/InfoRequested'
import NotApproved from '@/features/student/application/pages/NotApproved'
import ChangeExam from '@/features/student/application/pages/ChangeExam'
import StudentHome from '@/features/student/dashboard/pages/StudentHome'
import Progress from '@/features/student/dashboard/pages/Progress'
import MonthlyUpdate from '@/features/student/dashboard/pages/MonthlyUpdate'
import ExamResult from '@/features/student/dashboard/pages/ExamResult'
import Funding from '@/features/student/dashboard/pages/Funding'

// Every route of the app. Screen numbers match docs/student-screens.md.
// Titles and steps of the student screens are in features/student/data/screens.js.
const App = () => {
  return (
    <>
      <ScrollToTop />

      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/student">
          {/* Eligibility and sign-up (01–06, 27) */}
          <Route element={<AuthLayout />}>
            <Route index element={<Welcome />} />
            <Route path="eligibility" element={<Eligibility />} />
            <Route path="not-eligible" element={<NotEligible />} />
            <Route path="no-institute" element={<NoInstitute />} />
          </Route>
          <Route element={<AuthLayout width="md" />}>
            <Route path="sign-in" element={<StudentSignIn />} />
            <Route path="verify-mobile" element={<StudentVerifyMobile />} />
          </Route>
          <Route element={<AuthLayout width="waitlist" />}>
            <Route path="waitlist" element={<Waitlist />} />
          </Route>

          {/* Application steps (07–18) */}
          <Route element={<ApplicationLayout />}>
            <Route path="application" element={<MyApplication />} />
            <Route path="draft-expired" element={<DraftExpired />} />
            <Route path="consent" element={<Consent />} />
            <Route path="about-you" element={<AboutYou />} />
            <Route path="school" element={<School />} />
            <Route path="course-fee" element={<CourseFee />} />
            <Route path="request-institute" element={<RequestInstitute />} />
            <Route path="documents" element={<Documents />} />
            <Route path="income-proof" element={<IncomeProof />} />
            <Route path="story" element={<Story />} />
            <Route path="review" element={<Review />} />
          </Route>

          {/* After submit (19–26) */}
          <Route element={<DashboardLayout />}>
            <Route path="info-requested" element={<InfoRequested />} />
            <Route path="not-approved" element={<NotApproved />} />
            <Route path="change-exam" element={<ChangeExam />} />
            <Route path="home" element={<StudentHome />} />
            <Route path="progress" element={<Progress />} />
            <Route path="monthly-update" element={<MonthlyUpdate />} />
            <Route path="exam-result" element={<ExamResult />} />
            <Route path="funding" element={<Funding />} />
          </Route>
        </Route>

        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  )
}

export default App
