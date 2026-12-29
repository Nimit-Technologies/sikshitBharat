import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { Button, ScreenCard, SmallText } from '@/shared/components/common'
import { Panel, PanelRow } from '@/features/student/components/common'
import { FormCheckbox } from '@/shared/components/form'
import { institute } from '@/features/student/data/sampleStudent'
import {
  getBatchLabel,
  getMissingDocuments,
  getRequestedNeed,
  getRequiredDocuments,
  isPhotoShown,
} from '@/features/student/application/lib/application'
import { checkEligibility } from '@/features/student/lib/eligibility'
import { formatDate, formatRupees } from '@/features/student/lib/format'
import { completeStep, selectStudent } from '@/features/student/slice'

const joinParts = (...parts) => parts.filter(Boolean).join(' · ')

const Review = () => {
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const [isConfirmed, setIsConfirmed] = useState(false)
  const { eligibility, consent, about, school, courseFee, documents, story, completedSteps } =
    useSelector(selectStudent)

  const required = getRequiredDocuments(eligibility)
  const missing = getMissingDocuments(eligibility, documents.files)
  const hasConsent = completedSteps.includes(1)
  const hasPhoto = isPhotoShown(consent)

  const isDone = (step) => completedSteps.includes(step)

  const summary = [
    {
      title: 'Guardian and consent',
      path: '/student/consent',
      detail: joinParts(
        `${consent.guardianFirstName} ${consent.guardianLastName} (${consent.relationship})`,
        hasConsent ? `${consent.method} ${consent.approvedOn}`.trim() : 'Consent not given yet',
        hasConsent && (hasPhoto ? 'photo allowed' : 'photo hidden'),
      ),
    },
    {
      title: 'About you',
      path: '/student/about-you',
      detail:
        isDone(2) &&
        joinParts(
          `${about.firstName} ${about.lastName}`,
          formatDate(consent.dateOfBirth),
          eligibility.studentClass,
          eligibility.income,
          `${about.city}, ${about.district} ${about.pinCode}`,
        ),
    },
    {
      title: 'School and marks',
      path: '/student/school',
      detail:
        isDone(3) &&
        joinParts(
          school.name.split(',')[0],
          school.board,
          `Class 10: ${eligibility.class10}%${eligibility.digilocker ? ' (DigiLocker)' : ''}`,
        ),
    },
    {
      title: 'Exam, course and fee',
      path: '/student/course-fee',
      detail:
        isDone(4) &&
        (courseFee.requestedInstitute
          ? joinParts(eligibility.exam, courseFee.requestedInstitute, 'waiting for approval')
          : joinParts(
              eligibility.exam,
              institute.name,
              getBatchLabel(courseFee.batch),
              `${formatRupees(getRequestedNeed(courseFee))} requested`,
            )),
    },
    {
      title: 'Documents',
      path: '/student/documents',
      detail: `${required.length - missing.length} of ${required.length} required ready`,
    },
    {
      title: 'Your story',
      path: '/student/story',
      detail:
        isDone(6) && joinParts(`${story.text.length} characters`, hasPhoto ? 'photo shown' : 'photo hidden'),
    },
  ]

  const { errors, institutes } = checkEligibility(eligibility)
  const hasFilledSteps = [2, 3, 6].every((step) => completedSteps.includes(step))
  const checks = [
    { label: hasConsent ? `Consent done (${consent.method})` : 'Consent done', isDone: hasConsent },
    // Listed only while something is still to fill in.
    ...(hasFilledSteps ? [] : [{ label: 'About you, school and story filled in', isDone: false }]),
    { label: 'All required documents ready', isDone: missing.length === 0 },
    {
      label: 'Institute is approved',
      isDone: completedSteps.includes(4) && !courseFee.requestedInstitute && institutes > 0,
    },
    { label: `Marks meet the ${eligibility.exam} rule`, isDone: !errors.class10 },
  ]
  const canSubmit = checks.every((check) => check.isDone)

  // TODO: submit the application through the API.
  const handleSubmit = () => {
    dispatch(completeStep(7))
    navigate('/student/info-requested')
  }

  return (
    <ScreenCard
      title="Review your application"
      description="After you submit you can’t edit until a verifier asks for changes."
      onSubmit={handleSubmit}
      blockedReason={isConfirmed ? '' : 'Tick the box to confirm all information is true.'}
      actions={
        <>
          <Button to="/student/application" variant="text">
            Save and exit
          </Button>
          <Button type="submit" disabled={!canSubmit}>
            Submit application
          </Button>
        </>
      }
    >
      <Panel>
        {summary.map(({ title, detail, path }) => (
          <PanelRow key={title} title={title} detail={detail || 'Not filled in yet'}>
            <Button to={path} variant="link" aria-label={`Edit ${title}`}>
              Edit
            </Button>
          </PanelRow>
        ))}
      </Panel>

      <Panel title="Before you submit" tone="muted">
        <ul className="flex flex-col gap-3">
          {checks.map(({ label, isDone }) => (
            <li key={label} className="flex min-h-[18.4px] gap-2 text-sm">
              <span
                aria-hidden="true"
                className={`font-[system-ui] font-bold ${isDone ? 'text-student-success' : 'text-red-700'}`}
              >
                {isDone ? '✓' : '✗'}
              </span>
              <span>
                {label}
                {!isDone && <span className="font-semibold text-red-700"> – to fix</span>}
              </span>
            </li>
          ))}
        </ul>
        <SmallText>
          If anything is missing, the Submit button stays off and this list shows what to fix.
        </SmallText>
      </Panel>

      <FormCheckbox
        label="I confirm all information is true. I understand false information will cancel my application."
        checked={isConfirmed}
        onChange={(event) => setIsConfirmed(event.target.checked)}
      />
    </ScreenCard>
  )
}

export default Review
