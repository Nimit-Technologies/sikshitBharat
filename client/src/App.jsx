import { lazy, Suspense } from 'react'
import { Route, Routes } from 'react-router-dom'
import NotFound from '@/pages/NotFound'
import landingPageData from '@/features/landingPage/data/landingPageData'
import ScrollToTop from '@/shared/components/layout/scrollToTop'
import SignedInOnly from '@/features/auth/components/signedInOnly'
import SignedOutOnly from '@/features/auth/components/signedOutOnly'
import useSessionOwner from '@/features/auth/hooks/useSessionOwner'
import { privacyPolicy, terms } from '@/features/legal/data/legalText'
import AuthLayout from '@/features/student/components/layout/authLayout'
import StudentSession from '@/features/student/components/layout/studentSession'
import DashboardLayout from '@/features/student/components/layout/dashboardLayout'
import ApplicationLayout from '@/features/student/application/components/applicationLayout'

// Each page is its own file, downloaded when it is first opened. So is the website header and footer:
// it brings the animation library, which the student pages do not need.
const SiteLayout = lazy(() => import('@/shared/components/layout/siteLayout'))
const Home = lazy(() => import('@/pages/Home'))
const LegalPage = lazy(() => import('@/features/legal/pages/LegalPage'))
const Welcome = lazy(() => import('@/features/student/eligibility/pages/Welcome'))
const Eligibility = lazy(() => import('@/features/student/eligibility/pages/Eligibility'))
const NotEligible = lazy(() => import('@/features/student/eligibility/pages/NotEligible'))
const NoInstitute = lazy(() => import('@/features/student/eligibility/pages/NoInstitute'))
const StudentSignIn = lazy(() => import('@/features/student/eligibility/pages/StudentSignIn'))
const StudentSsoCallback = lazy(() => import('@/features/student/eligibility/pages/StudentSsoCallback'))
const StudentVerifyMobile = lazy(() => import('@/features/student/eligibility/pages/StudentVerifyMobile'))
const EditAnswers = lazy(() => import('@/features/student/eligibility/pages/EditAnswers'))
const Waitlist = lazy(() => import('@/features/student/eligibility/pages/Waitlist'))
const MyApplication = lazy(() => import('@/features/student/application/pages/MyApplication'))
const DraftExpired = lazy(() => import('@/features/student/application/pages/DraftExpired'))
const Consent = lazy(() => import('@/features/student/application/steps/Consent'))
const AboutYou = lazy(() => import('@/features/student/application/steps/AboutYou'))
const School = lazy(() => import('@/features/student/application/steps/School'))
const CourseFee = lazy(() => import('@/features/student/application/steps/CourseFee'))
const RequestInstitute = lazy(() => import('@/features/student/application/pages/RequestInstitute'))
const Documents = lazy(() => import('@/features/student/application/steps/Documents'))
const IncomeProof = lazy(() => import('@/features/student/application/pages/IncomeProof'))
const Story = lazy(() => import('@/features/student/application/steps/Story'))
const Review = lazy(() => import('@/features/student/application/steps/Review'))
const InfoRequested = lazy(() => import('@/features/student/application/pages/InfoRequested'))
const NotApproved = lazy(() => import('@/features/student/application/pages/NotApproved'))
const ChangeExam = lazy(() => import('@/features/student/application/pages/ChangeExam'))
const StudentHome = lazy(() => import('@/features/student/dashboard/pages/StudentHome'))
const Progress = lazy(() => import('@/features/student/dashboard/pages/Progress'))
const MonthlyUpdate = lazy(() => import('@/features/student/dashboard/pages/MonthlyUpdate'))
const ExamResult = lazy(() => import('@/features/student/dashboard/pages/ExamResult'))
const Funding = lazy(() => import('@/features/student/dashboard/pages/Funding'))

// Every route of the app. Screen numbers match docs/student-screens.md.
// Titles and steps of the student screens are in features/student/data/screens.js.
const App = () => {
  useSessionOwner()

  return (
    <>
      <ScrollToTop />

      <Suspense fallback={null}>
        <Routes>
          <Route element={<SiteLayout header={landingPageData.header} footer={landingPageData.footer} />}>
            <Route path="/" element={<Home />} />
            <Route path="/privacy-policy" element={<LegalPage document={privacyPolicy} />} />
            <Route path="/terms" element={<LegalPage document={terms} />} />

            <Route path="/student">
              {/* Eligibility and sign-up (01–06, 27). Signed-in students go to their home. */}
              <Route element={<SignedOutOnly redirectTo="/student/home" />}>
                <Route element={<AuthLayout />}>
                  <Route index element={<Welcome />} />
                  <Route path="eligibility" element={<Eligibility />} />
                  <Route path="not-eligible" element={<NotEligible />} />
                  <Route path="no-institute" element={<NoInstitute />} />
                </Route>
                <Route element={<AuthLayout width="md" />}>
                  <Route path="sign-in" element={<StudentSignIn />} />
                </Route>
              </Route>
              <Route element={<AuthLayout width="md" />}>
                <Route path="sso-callback" element={<StudentSsoCallback />} />
              </Route>

              <Route element={<SignedInOnly redirectTo="/student/sign-in" />}>
                <Route element={<StudentSession />}>
                  <Route element={<AuthLayout width="md" />}>
                    <Route path="verify-mobile" element={<StudentVerifyMobile />} />
                  </Route>
                  <Route element={<AuthLayout />}>
                    <Route path="edit-answers" element={<EditAnswers />} />
                  </Route>
                  <Route element={<AuthLayout width="waitlist" />}>
                    <Route path="waitlist" element={<Waitlist />} />
                  </Route>
                </Route>
              </Route>
            </Route>

            <Route path="*" element={<NotFound />} />
          </Route>

          {/* The application and the dashboard: signed-in students only, without the website header. */}
          <Route path="/student" element={<SignedInOnly redirectTo="/student/sign-in" />}>
            <Route element={<StudentSession />}>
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
          </Route>
        </Routes>
      </Suspense>
    </>
  )
}

export default App
