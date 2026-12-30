import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Button, ScreenCard, SmallText } from '@/shared/components/common'
import { Panel, PanelRow } from '@/features/student/components/common'
import { FormCheckbox } from '@/shared/components/form'
import { useSubmitApplicationMutation } from '@/features/student/api'
import {
  getBatchLabel,
  getMissingDocuments,
  getRequiredDocuments,
  isPhotoShown,
} from '@/features/student/application/lib/application'
import useStudent from '@/features/student/hooks/useStudent'
import { formatDate, formatDay, formatPaise, toIsoDate } from '@/features/student/lib/format'

const joinParts = (...parts) => parts.filter(Boolean).join(' · ')

const Review = () => {
  const navigate = useNavigate()
  const [isConfirmed, setIsConfirmed] = useState(false)
  const [submitApplication] = useSubmitApplicationMutation()
  const student = useStudent()
  const { application, eligibility, consent, about, school, courseFee, story, completedSteps } = student

  const required = getRequiredDocuments(eligibility)
  const missing = getMissingDocuments(eligibility, application.documents)
  const hasConsent = completedSteps.includes(1)
  const hasPhoto = isPhotoShown(consent)
  const isDraft = student.status === 'DRAFT'

  const isDone = (step) => completedSteps.includes(step)

  const summary = [
    {
      title: 'Guardian and consent',
      path: '/student/consent',
      detail: joinParts(
        `${consent.guardianFirstName} ${consent.guardianLastName} (${consent.relationship})`,
        hasConsent ? `${consent.method} ${formatDay(consent.approvedOn)}` : 'Consent not given yet',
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
          formatDate(toIsoDate(consent.dateOfBirth)),
          eligibility.studentClass,
          eligibility.income,
          `${about.city}, ${about.district} ${about.pinCode}`,
        ),
    },
    {
      title: 'School and marks',
      path: '/student/school',
      detail: isDone(3) && joinParts(school.name, school.board, `Class 10: ${school.class10}%`),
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
              application.batch?.course.institute.name,
              getBatchLabel(application.batch),
              `${formatPaise(application.requestedNeed)} requested`,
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
      detail: isDone(6) && joinParts(`${story.length} characters`, hasPhoto ? 'photo shown' : 'photo hidden'),
    },
  ]

  // The server decides what still stops the application; each of its issues belongs to one line here.
  const getIssues = (...sections) => application.issues.filter(({ section }) => sections.includes(section))
  const detailsIssues = getIssues('about', 'school', 'story')
  const checks = [
    { label: hasConsent ? `Consent done (${consent.method})` : 'Consent done', issues: getIssues('consent') },
    // Listed only while something is still to fill in.
    ...(detailsIssues.length > 0
      ? [{ label: 'About you, school and story filled in', issues: detailsIssues }]
      : []),
    {
      label: 'All required documents ready',
      issues: getIssues('documents'),
      // Which files are missing shows on the Documents step.
      reason: missing.length === 0 && getIssues('documents')[0]?.message,
    },
    {
      label: 'Institute is approved',
      issues: getIssues('courseFee'),
      reason: getIssues('courseFee')[0]?.message,
    },
    {
      label: `Answers meet the ${eligibility.exam} rules`,
      issues: getIssues('eligibility'),
      reason: getIssues('eligibility')
        .map(({ message }) => message)
        .join(' '),
    },
  ]
  const canSubmit = application.issues.length === 0

  const handleSubmit = async () => {
    await submitApplication({ truthConfirmed: true }).unwrap()
    navigate('/student/info-requested')
  }

  return (
    <ScreenCard
      title={isDraft ? 'Review your application' : 'Your application'}
      description={
        isDraft
          ? 'After you submit you can’t edit until a verifier asks for changes.'
          : 'This is what you submitted.'
      }
      onSubmit={isDraft ? handleSubmit : undefined}
      blockedReason={isConfirmed ? '' : 'Tick the box to confirm all information is true.'}
      actions={
        isDraft ? (
          <>
            <Button to="/student/application" variant="text">
              Save and exit
            </Button>
            <Button type="submit" disabled={!canSubmit}>
              Submit application
            </Button>
          </>
        ) : (
          <Button to="/student/home">Back to home</Button>
        )
      }
    >
      <Panel>
        {summary.map(({ title, detail, path }) => (
          <PanelRow key={title} title={title} detail={detail || 'Not filled in yet'}>
            <Button to={path} variant="link" aria-label={`${isDraft ? 'Edit' : 'View'} ${title}`}>
              {isDraft ? 'Edit' : 'View'}
            </Button>
          </PanelRow>
        ))}
      </Panel>

      {isDraft && (
        <>
          <Panel title="Before you submit" tone="muted">
            <ul className="flex flex-col gap-3">
              {checks.map(({ label, issues, reason }) => (
                <li key={label} className="flex min-h-[18.4px] gap-2 text-sm">
                  <span
                    aria-hidden="true"
                    className={`font-[system-ui] font-bold ${issues.length === 0 ? 'text-student-success' : 'text-red-700'}`}
                  >
                    {issues.length === 0 ? '✓' : '✗'}
                  </span>
                  <span>
                    {label}
                    {issues.length > 0 && <span className="font-semibold text-red-700"> – to fix</span>}
                    {issues.length > 0 && reason && (
                      <span className="block text-[13px] text-student-muted">{reason}</span>
                    )}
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
        </>
      )}
    </ScreenCard>
  )
}

export default Review
