// Tab 1 of the student profile: personal details, address and contact (read-only).
//
// Props:
//   student       the profile: names, mobile, email, gender, dateOfBirth, studentType, dropYears,
//                 casteCategory, familyIncomeBand, photoConsent, shortStory, address: {...}
//   title         heading, e.g. "Tab 1 · Profile"; no heading without it
//   actionLabel   text of the edit button, default "Edit (on request)"
//   onEdit        called by the edit button; the button is disabled without it
import { Button } from '@/shared/components/ui/button'
import { FieldSection } from '../ProfileFields'
import { EMPTY, formatDate, withVerified, yesNo } from '../profileFormat'

const StudentProfileTab = ({ student: s, title, actionLabel = 'Edit (on request)', onEdit }) => {
  const personal = [
    ['First name', s.firstName],
    ['Middle name', s.middleName],
    ['Last name', s.lastName],
    ['Mobile number', withVerified(s.mobile, s.mobileVerified, 'OTP verified')],
    ['Email', s.email],
    ['Gender', s.gender],
    ['Date of birth', formatDate(s.dateOfBirth)],
    ['Student type', s.studentType],
    ['Drop years', s.dropYears ? String(s.dropYears) : EMPTY],
    ['Caste category', s.casteCategory],
    ['Family income band', s.familyIncomeBand],
    ['Photo', 'From Documents'],
    ['Photo consent', yesNo(s.photoConsent)],
    ['Short story', s.shortStory],
  ]

  const { address: a } = s
  const address = [
    ['Address line 1', a.line1],
    ['Address line 2', a.line2],
    ['Landmark', a.landmark],
    ['City / town / village', a.city],
    ['District', a.district],
    ['State', a.state],
    ['Pin code', a.pinCode],
    ['Country', a.country],
  ]

  const contact = [
    ['Mobile', withVerified(s.mobile, s.mobileVerified)],
    ['Alternate mobile', s.alternateMobile],
    ['Email', withVerified(s.email, s.emailVerified)],
  ]

  return (
    <div className="space-y-5">
      {title && (
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <h2 className="font-semibold">{title}</h2>
          <Button
            size="lg"
            onClick={onEdit}
            disabled={!onEdit}
            title={onEdit ? undefined : 'Not connected yet'}
          >
            {actionLabel}
          </Button>
        </div>
      )}
      <FieldSection title="Personal details" fields={personal} />
      <FieldSection title="Address" fields={address} />
      <FieldSection title="Contact" fields={contact} />
    </div>
  )
}

export default StudentProfileTab
