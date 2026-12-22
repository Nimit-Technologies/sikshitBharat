import StudentHeader from '@/features/student/components/layout/studentHeader'
import StudentSidebar from '@/features/student/components/layout/studentSidebar'
import PersonalDetailsForm from '@/features/student/components/sections/personalDetailsForm'
import personalDetailsData from '@/features/student/data/personalDetailsData'

const PersonalDetails = () => {
  const sidebarData = {
    ...personalDetailsData.sidebar,
    title: personalDetailsData.sidebar.applicationLabel,
    description: personalDetailsData.sidebar.academicYear,
    steps: personalDetailsData.sidebar.steps.map((label, index) => ({
      id: index + 1,
      label,
    })),
  }

  const handleSubmit = (formData) => {
    console.log('Personal details:', formData)
  }

  const handleSaveDraft = (formData) => {
    console.log('Saved draft:', formData)
  }

  return (
    <div className="min-h-screen bg-[#F5F6FA]">
      <div className="grid min-h-screen grid-cols-1 lg:grid-cols-[290px_1fr]">
        <aside className="hidden lg:block">
          <StudentSidebar data={sidebarData} />
        </aside>

        <div className="flex min-w-0 flex-col">
          <StudentHeader data={personalDetailsData.header} />

          <main className="mx-auto w-full max-w-5xl px-4 py-6 sm:px-6 lg:px-10 lg:py-10">
            <PersonalDetailsForm
              data={personalDetailsData.form}
              onSubmit={handleSubmit}
              onSaveDraft={handleSaveDraft}
            />
          </main>
        </div>
      </div>
    </div>
  )
}

export default PersonalDetails
