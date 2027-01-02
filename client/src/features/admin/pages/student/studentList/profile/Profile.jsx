import { useState } from 'react'
import StudentProfileTab from '@/features/admin/components/student/studentList/profile/StudentProfileTab'
import StudentEditProfileTab from '@/features/admin/components/student/studentList/profile/StudentEditProfileTab'
import {
  useGetStudentProfileQuery,
  useUpdateStudentProfileMutation,
} from '@/features/admin/services/studentApi'
import { STUDENT_TYPES } from '@/features/admin/data/student/dummyStudents'
import {
  CASTE_CATEGORIES,
  DROP_YEARS,
  GENDERS,
  INCOME_BANDS,
} from '@/features/admin/data/student/dummyProfile'

const OPTIONS = {
  genders: GENDERS,
  studentTypes: STUDENT_TYPES,
  casteCategories: CASTE_CATEGORIES,
  incomeBands: INCOME_BANDS,
  dropYears: DROP_YEARS,
}

// Profile tab of the student profile: shows the profile, and the edit form after "Edit (on request)".
// Fetches and saves the data here and passes it to the design components as props.
const Profile = ({ student, tabNumber }) => {
  const { data, isLoading, isError, refetch } = useGetStudentProfileQuery(student.id)
  const [updateProfile, { isLoading: saving, error: saveError, reset }] = useUpdateStudentProfileMutation()
  const [editing, setEditing] = useState(false)
  const label = editing ? 'Edit profile' : 'Profile'
  const title = tabNumber ? `Tab ${tabNumber} · ${label}` : label

  if (isLoading) {
    return <p className="py-8 text-center text-sm text-muted-foreground">Loading profile…</p>
  }

  if (isError) {
    return (
      <div className="space-y-2 py-8 text-center text-sm">
        <p className="text-muted-foreground">Could not load the profile.</p>
        <button type="button" onClick={refetch} className="cursor-pointer underline">
          Try again
        </button>
      </div>
    )
  }

  const openEdit = () => {
    reset()
    setEditing(true)
  }

  const handleSave = async (values) => {
    try {
      await updateProfile({ studentId: student.id, values }).unwrap()
      setEditing(false)
    } catch {
      // Stay in the form; the error message comes from `saveError`.
    }
  }

  if (editing) {
    return (
      <StudentEditProfileTab
        title={title}
        profile={data}
        options={OPTIONS}
        onSave={handleSave}
        onCancel={() => setEditing(false)}
        saving={saving}
        saveError={saveError && (saveError.data?.error ?? 'Could not save the profile. Please try again.')}
      />
    )
  }

  return <StudentProfileTab title={title} student={data} onEdit={openEdit} />
}

export default Profile
