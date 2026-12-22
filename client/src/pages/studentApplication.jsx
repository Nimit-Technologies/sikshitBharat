import StudentLayout from '@/features/student/components/layout/studentLayout'
import StudentSidebar from '@/features/student/components/layout/studentSidebar'
import StudentHeader from '@/features/student/components/layout/studentHeader'
import ApplicationForm from '@/features/student/components/sections/applicationForm'

import studentApplicationData from '@/features/student/data/studentApplicationData'

const StudentApplication = () => {
  const { sidebar, header, form } = studentApplicationData

  const handleLogin = () => {
    console.log('Login clicked')
  }

  const handleStartApplication = (formData) => {
    console.log('Student application details:', formData)
  }

  return (
    <StudentLayout
      sidebar={<StudentSidebar data={sidebar} />}
      header={<StudentHeader {...header} showLogin={false} />}
    >
      <ApplicationForm data={form} onLogin={handleLogin} onStartApplication={handleStartApplication} />
    </StudentLayout>
  )
}

export default StudentApplication
