import { Link } from 'react-router-dom'
import { Button, ScreenCard, SmallText } from '@/shared/components/common'
import { FieldGrid } from '@/features/student/components/form'

const Welcome = () => (
  <ScreenCard
    title="Welcome to Sikshit Bharat"
    description="Tell us who you are so we can show the right sign-up."
    actions={
      <>
        <Button to="/student/sign-in" variant="text">
          I already have an account
        </Button>
        <Button to="/student/eligibility">Continue as student</Button>
      </>
    }
  >
    <FieldGrid>
      <Link
        to="/student/eligibility"
        className="flex flex-col gap-2 rounded-xl border-2 border-student-blue bg-student-tint-soft p-5"
      >
        <span className="text-[17px] font-bold text-student-navy">I am a student</span>
        <span className="text-sm leading-normal text-student-label">
          Get your coaching fees sponsored. For Class 11, Class 12 and droppers preparing for JEE, NEET or
          CUET.
        </span>
      </Link>

      <Link
        to="/#support-ways"
        reloadDocument
        className="flex flex-col gap-2 rounded-xl border border-student-border bg-white p-5"
      >
        <span className="text-[17px] font-bold">I want to sponsor</span>
        <span className="text-sm leading-normal text-student-label">
          Fund a verified student. Individuals, companies, NGOs and MPs or MLAs.
        </span>
      </Link>
    </FieldGrid>

    <SmallText>Students check eligibility first. Only eligible students can create an account.</SmallText>
  </ScreenCard>
)

export default Welcome
