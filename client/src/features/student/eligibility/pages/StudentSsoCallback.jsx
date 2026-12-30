import SsoCallback from '@/features/auth/pages/SsoCallback'

const StudentSsoCallback = () => (
  <SsoCallback signInPath="/student/sign-in" nextPath="/student/home" newUserPath="/student/verify-mobile" />
)

export default StudentSsoCallback
