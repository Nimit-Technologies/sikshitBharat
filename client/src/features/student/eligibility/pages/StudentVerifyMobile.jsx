import VerifyMobile from '@/features/auth/pages/VerifyMobile'

const StudentVerifyMobile = () => (
  <VerifyMobile
    nextPath="/student/application"
    mobileHint="Use a number you’ll keep for the next two years. If you share this phone with your parent, that’s fine."
  />
)

export default StudentVerifyMobile
