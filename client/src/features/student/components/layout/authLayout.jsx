import { Link, Outlet } from 'react-router-dom'

const journey = [
  'Check eligibility and sign up',
  'Your guardian approves by OTP',
  'Apply and upload documents',
  'A verifier calls you and your guardian',
  'Get listed and funded',
  'Update your progress every month',
]

const widths = { md: 'max-w-[620px]', waitlist: 'max-w-[640px]', lg: 'max-w-[680px]' }

// Navy introduction panel beside the eligibility and sign-up screens. On phones it is one line, because
// the website header above it already shows the name.
const AuthLayout = ({ width = 'lg' }) => (
  <div className="student-screen flex min-h-screen flex-col bg-student-bg font-student text-student-ink lg:flex-row">
    <aside className="flex shrink-0 flex-col gap-5 bg-student-navy px-4 py-4 text-white sm:px-8 lg:w-[440px] lg:px-11 lg:py-14">
      <Link to="/" className="hidden font-student-display text-xl font-bold lg:block">
        Sikshit Bharat
      </Link>

      <p className="font-student-display text-base font-bold leading-snug lg:text-[38px] lg:leading-[1.15]">
        Coaching for JEE, NEET and CUET, sponsored.
      </p>

      <p className="hidden text-[15px] leading-[1.6] text-blue-100 lg:block">
        Verified students are matched with sponsors. Fees are paid directly to your institute, never to you.
      </p>

      <ol className="hidden list-decimal flex-col gap-2 pl-5 text-sm text-student-tint lg:flex">
        {journey.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ol>
    </aside>

    <main className="min-w-0 flex-1 px-3 py-5 min-[360px]:px-4 sm:py-8 sm:px-8 lg:px-14 lg:py-16">
      <div className={`mx-auto lg:mx-0 ${widths[width]}`}>
        <Outlet />
      </div>
    </main>
  </div>
)

export default AuthLayout
