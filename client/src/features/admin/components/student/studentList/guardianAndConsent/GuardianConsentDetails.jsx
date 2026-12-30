import { Button } from '@/shared/components/ui/button'

// Guardian and consent tab: the whole design, self-contained. It does no data
// fetching; the page passes everything in as props.
//
// Props:
//   title              heading, e.g. "Tab 2 · Guardian and consent"
//   guardian           { firstName, lastName, relationship, mobile, mobileVerified,
//                        email, aadhaarLast4, occupation }
//   consent            { otpVerifiedAt, signedForm: { fileName, url } | null, textVersion,
//                        selfConsent: { required, done, date } }
//   onViewConsentForm  called by "View consent form"; the button is disabled without it

const EMPTY = '—'

// '2026-11-02' or '2026-11-02T14:35:00' → '02/11/2026' / '02/11/2026 14:35'
function formatDate(iso, withTime = false) {
  if (!iso) return EMPTY
  const [y, m, d] = iso.slice(0, 10).split('-')
  const time = withTime ? iso.slice(11, 16) : ''
  return `${d}/${m}/${y}${time ? ` ${time}` : ''}`
}

function selfConsentText(selfConsent) {
  if (!selfConsent?.required) return 'Not needed (under 18)'
  return selfConsent.done ? `Done · ${formatDate(selfConsent.date)}` : 'Pending'
}

const Field = ({ label, value }) => (
  <div className="min-w-0">
    <p className="mb-1 text-[11px] font-medium tracking-wide text-muted-foreground uppercase">{label}</p>
    <div className="min-h-8 rounded-md border border-border bg-muted/40 px-2.5 py-1.5 text-sm break-words">
      {value || EMPTY}
    </div>
  </div>
)

const Section = ({ title, fields }) => (
  <section>
    <h3 className="mb-2 text-sm font-semibold">{title}</h3>
    <div className="grid grid-cols-1 gap-x-4 gap-y-3 sm:grid-cols-2 lg:grid-cols-3">
      {fields.map(([label, value]) => (
        <Field key={label} label={label} value={value} />
      ))}
    </div>
  </section>
)

const GuardianConsentDetails = ({
  title = 'Guardian and consent',
  guardian = {},
  consent = {},
  onViewConsentForm,
}) => {
  const guardianFields = [
    ['First name', guardian.firstName],
    ['Last name', guardian.lastName],
    ['Relationship', guardian.relationship],
    [
      'Mobile',
      guardian.mobile &&
        (guardian.mobileVerified ? `${guardian.mobile} · receives consent OTP` : guardian.mobile),
    ],
    ['Email', guardian.email],
    ['Aadhaar', guardian.aadhaarLast4 && `XXXX XXXX ${guardian.aadhaarLast4}`],
    ['Occupation', guardian.occupation],
  ]

  const consentFields = [
    ['Consent OTP verified at', formatDate(consent.otpVerifiedAt, true)],
    ['Signed consent form', consent.signedForm && `${consent.signedForm.fileName} · from Documents`],
    ['Consent text version', consent.textVersion],
    ['Self-consent (over 18)', selfConsentText(consent.selfConsent)],
  ]

  return (
    <div>
      <div className="mb-3 flex items-center justify-between gap-3">
        <h2 className="font-semibold">{title}</h2>
        <Button
          onClick={onViewConsentForm}
          disabled={!onViewConsentForm}
          title={onViewConsentForm ? undefined : 'No signed form available'}
        >
          View consent form
        </Button>
      </div>
      {/* <p className="mb-4 text-sm">{DESCRIPTION}</p> */}

      <div className="space-y-5">
        <Section title="Guardian" fields={guardianFields} />
        <Section title="Consent" fields={consentFields} />
      </div>
    </div>
  )
}

export default GuardianConsentDetails
