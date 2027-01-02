import { useMemo, useState } from 'react'
import { Button } from '@/shared/components/ui/button'
import { cn } from '@/shared/lib/utils'

// Profile tab, edit mode: the whole form, self-contained. It does no data fetching or saving;
// the page passes the profile and the choices in as props and saves through onSave.
//
// Props:
//   title         heading, e.g. "Tab 1 · Edit profile"
//   profile       { firstName, middleName, lastName, mobile, mobileVerified, alternateMobile, email,
//                   emailVerified, gender, dateOfBirth, studentType, dropYears, casteCategory,
//                   familyIncomeBand, photoConsent, shortStory,
//                   address: { line1, line2, landmark, city, district, state, pinCode, country } }
//   options       { genders, studentTypes, casteCategories, incomeBands, dropYears }  (arrays)
//   onSave        (values) => void | Promise; gets only the editable fields, with dropYears as a
//                 number (or null) and photoConsent as true / false
//   onCancel      called by "Cancel"
//   saving        true while saving: the buttons are disabled
//   saveError     message shown above the buttons when saving failed
//
// Mobile and email are shown but not editable: they are verified by OTP.

const today = () => new Date().toISOString().slice(0, 10)

// Read / write a value by its field name, e.g. 'address.pinCode'.
const getValue = (obj, path) => path.split('.').reduce((o, key) => o?.[key], obj)
function setValue(obj, path, value) {
  const [head, ...rest] = path.split('.')
  return { ...obj, [head]: rest.length ? setValue(obj[head] ?? {}, rest.join('.'), value) : value }
}

// Same values with every text trimmed.
function trimAll(value) {
  if (typeof value === 'string') return value.trim()
  if (value && typeof value === 'object') {
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, trimAll(v)]))
  }
  return value
}

// Returns { fieldName: message } for every invalid field; empty when the form is valid.
function validate(values, profile) {
  const v = trimAll(values)
  const errors = {}
  const add = (name, message) => {
    errors[name] ??= message
  }
  const required = (name, label) => !getValue(v, name) && add(name, `${label} is required`)
  const max = (name, length) =>
    (getValue(v, name) ?? '').length > length && add(name, `Up to ${length} characters`)

  required('firstName', 'First name')
  max('firstName', 50)
  max('middleName', 50)
  required('lastName', 'Last name')
  max('lastName', 50)
  if (!v.gender) add('gender', 'Select a gender')
  required('dateOfBirth', 'Date of birth')
  if (v.dateOfBirth && v.dateOfBirth > today()) add('dateOfBirth', 'Date of birth cannot be in the future')
  if (!v.studentType) add('studentType', 'Select a student type')
  if (v.studentType === 'Dropper' && !v.dropYears) add('dropYears', 'Select drop years')
  max('shortStory', 500)

  // The saved number may be masked (98XXXXXX10); only a new number must be 10 digits.
  const alt = v.alternateMobile
  if (alt && alt !== (profile.alternateMobile ?? '') && !/^\d{10}$/.test(alt)) {
    add('alternateMobile', 'Enter a 10-digit mobile number')
  }

  required('address.line1', 'Address line 1')
  max('address.line1', 100)
  max('address.line2', 100)
  max('address.landmark', 100)
  required('address.city', 'City / town / village')
  required('address.district', 'District')
  required('address.state', 'State')
  if (!/^\d{6}$/.test(v.address?.pinCode ?? '')) add('address.pinCode', 'Enter a 6-digit pin code')
  required('address.country', 'Country')
  for (const name of ['address.city', 'address.district', 'address.state', 'address.country']) max(name, 60)

  return errors
}

function toFormValues(p) {
  const a = p.address ?? {}
  return {
    firstName: p.firstName ?? '',
    middleName: p.middleName ?? '',
    lastName: p.lastName ?? '',
    gender: p.gender ?? '',
    dateOfBirth: p.dateOfBirth?.slice(0, 10) ?? '',
    studentType: p.studentType ?? '',
    dropYears: p.dropYears ? String(p.dropYears) : '',
    casteCategory: p.casteCategory ?? '',
    familyIncomeBand: p.familyIncomeBand ?? '',
    photoConsent: p.photoConsent ? 'yes' : 'no',
    shortStory: p.shortStory ?? '',
    alternateMobile: p.alternateMobile ?? '',
    address: {
      line1: a.line1 ?? '',
      line2: a.line2 ?? '',
      landmark: a.landmark ?? '',
      city: a.city ?? '',
      district: a.district ?? '',
      state: a.state ?? '',
      pinCode: a.pinCode ?? '',
      country: a.country ?? 'India',
    },
  }
}

function toSaveValues(v) {
  return {
    ...v,
    dropYears: v.studentType === 'Dropper' ? Number(v.dropYears) : null,
    photoConsent: v.photoConsent === 'yes',
  }
}

const inputClass =
  'w-full rounded-md border border-border bg-background px-2.5 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:bg-muted/40 disabled:text-muted-foreground aria-invalid:border-destructive'

// Label + control + error message.
const FormField = ({ label, name, error, hint, className, children }) => (
  <div className={cn('min-w-0', className)}>
    <label
      htmlFor={`profile-${name}`}
      className="mb-1 block text-[11px] font-medium tracking-wide text-muted-foreground uppercase"
    >
      {label}
    </label>
    {children}
    {error ? (
      <p className="mt-1 text-xs text-destructive">{error}</p>
    ) : (
      hint && <p className="mt-1 text-xs text-muted-foreground">{hint}</p>
    )}
  </div>
)

const Section = ({ title, children }) => (
  <section>
    <h3 className="mb-2 text-sm font-semibold">{title}</h3>
    <div className="grid grid-cols-1 gap-x-4 gap-y-3 sm:grid-cols-2 lg:grid-cols-3">{children}</div>
  </section>
)

const StudentEditProfileTab = ({
  title = 'Edit profile',
  profile = {},
  options = {},
  onSave,
  onCancel,
  saving = false,
  saveError,
}) => {
  const initial = useMemo(() => toFormValues(profile), [profile])
  const [values, setValues] = useState(initial)
  const [errors, setErrors] = useState({})
  // Errors show after the first Save; from then on they update as the user types.
  const [submitted, setSubmitted] = useState(false)

  const isDirty = JSON.stringify(trimAll(values)) !== JSON.stringify(trimAll(initial))
  const isDropper = values.studentType === 'Dropper'

  // value + onChange for the control of a field, by its name.
  const register = (name) => ({
    name,
    value: getValue(values, name) ?? '',
    onChange: (e) => {
      const next = setValue(values, name, e.target.value)
      setValues(next)
      if (submitted) setErrors(validate(next, profile))
    },
  })

  // Text input / select / textarea bound to the form by `name`.
  const input = (label, name, props = {}) => {
    const error = errors[name]
    return (
      <FormField label={label} name={name} error={error} hint={props.hint} className={props.className}>
        <input
          id={`profile-${name}`}
          type={props.type ?? 'text'}
          aria-invalid={Boolean(error)}
          className={cn(inputClass, 'h-9')}
          {...register(name)}
        />
      </FormField>
    )
  }

  const select = (label, name, choices = [], props = {}) => {
    const error = errors[name]
    return (
      <FormField label={label} name={name} error={error}>
        <select
          id={`profile-${name}`}
          aria-invalid={Boolean(error)}
          disabled={props.disabled}
          className={cn(inputClass, 'h-9')}
          {...register(name)}
        >
          <option value="">{props.placeholder ?? 'Select'}</option>
          {choices.map((c) => (
            <option key={c} value={String(c)}>
              {c}
            </option>
          ))}
        </select>
      </FormField>
    )
  }

  const readOnly = (label, value, verified) => (
    <FormField
      label={label}
      name={label}
      hint={verified ? 'Verified by OTP · cannot be edited here' : 'Cannot be edited here'}
    >
      <input id={`profile-${label}`} value={value || ''} disabled className={cn(inputClass, 'h-9')} />
    </FormField>
  )

  const submit = (e) => {
    e.preventDefault()
    setSubmitted(true)
    const found = validate(values, profile)
    setErrors(found)
    const first = Object.keys(found)[0]
    if (first) {
      document.getElementById(`profile-${first}`)?.focus()
      return
    }
    onSave?.(toSaveValues(trimAll(values)))
  }

  return (
    <form onSubmit={submit} noValidate className="space-y-5">
      <h2 className="font-semibold">{title}</h2>

      <Section title="Personal details">
        {input('First name', 'firstName')}
        {input('Middle name', 'middleName')}
        {input('Last name', 'lastName')}
        {select('Gender', 'gender', options.genders)}
        {input('Date of birth', 'dateOfBirth', { type: 'date' })}
        {select('Student type', 'studentType', options.studentTypes)}
        {select('Drop years', 'dropYears', options.dropYears, {
          disabled: !isDropper,
          placeholder: isDropper ? 'Select' : 'Only for droppers',
        })}
        {select('Caste category', 'casteCategory', options.casteCategories)}
        {select('Family income band', 'familyIncomeBand', options.incomeBands)}
        <FormField label="Photo consent" name="photoConsent" error={errors.photoConsent}>
          <select id="profile-photoConsent" className={cn(inputClass, 'h-9')} {...register('photoConsent')}>
            <option value="yes">Yes</option>
            <option value="no">No</option>
          </select>
        </FormField>
        <FormField
          label="Short story"
          name="shortStory"
          error={errors.shortStory}
          hint="Up to 500 characters"
          className="sm:col-span-2 lg:col-span-3"
        >
          <textarea
            id="profile-shortStory"
            rows={3}
            aria-invalid={Boolean(errors.shortStory)}
            className={cn(inputClass, 'resize-y py-1.5')}
            {...register('shortStory')}
          />
        </FormField>
      </Section>

      <Section title="Address">
        {input('Address line 1', 'address.line1')}
        {input('Address line 2', 'address.line2')}
        {input('Landmark', 'address.landmark')}
        {input('City / town / village', 'address.city')}
        {input('District', 'address.district')}
        {input('State', 'address.state')}
        {input('Pin code', 'address.pinCode')}
        {input('Country', 'address.country')}
      </Section>

      <Section title="Contact">
        {readOnly('Mobile', profile.mobile, profile.mobileVerified)}
        {input('Alternate mobile', 'alternateMobile')}
        {readOnly('Email', profile.email, profile.emailVerified)}
      </Section>

      {saveError && <p className="text-sm text-destructive">{saveError}</p>}

      <div className="flex justify-end gap-2 border-t border-border pt-4">
        <Button type="button" variant="outline" size="lg" onClick={onCancel} disabled={saving}>
          Cancel
        </Button>
        <Button type="submit" size="lg" disabled={saving || !isDirty || !onSave}>
          {saving ? 'Saving…' : 'Save changes'}
        </Button>
      </div>
    </form>
  )
}

export default StudentEditProfileTab
