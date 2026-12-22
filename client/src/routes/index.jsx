import { createBrowserRouter } from 'react-router-dom'

import Home from '@/pages/Home'
import NotFound from '@/pages/NotFound'

import StudentApplication from '@/pages/studentApplication'
import StudentSignIn from '@/pages/studentSignIn'
import ApplicationHome from '@/pages/applicationHome'

import PersonalDetails from '@/pages/personalDetails'
import ContactDetails from '@/pages/contactDetails'
import AddressDetails from '@/pages/addressDetails'
import GuardianDetails from '@/pages/guardianDetails'
import Consent from '@/pages/consent'
import SchoolDetails from '@/pages/schoolDetails'
import Marks from '@/pages/marks'
import ExamCourse from '@/pages/examCourse'
import RequestInstitute from '@/pages/requestInstitute'

export const router = createBrowserRouter([
  {
    path: '/',
    element: <Home />,
  },
  {
    path: '/student/application',
    element: <StudentApplication />,
  },
  {
    path: '/student/sign-in',
    element: <StudentSignIn />,
  },
  {
    path: '/student/home',
    element: <ApplicationHome />,
  },
  {
    path: '/student/personal-details',
    element: <PersonalDetails />,
  },
  {
    path: '/student/contact',
    element: <ContactDetails />,
  },
  {
    path: '/student/address',
    element: <AddressDetails />,
  },
  {
    path: '/student/guardian',
    element: <GuardianDetails />,
  },
  {
    path: '/student/consent',
    element: <Consent />,
  },
  {
    path: '/student/school',
    element: <SchoolDetails />,
  },
  {
    path: '/student/marks',
    element: <Marks />,
  },

  {
    path: '*',
    element: <NotFound />,
  },
])

export default router
