// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react'
import { Provider } from 'react-redux'
import { MemoryRouter } from 'react-router-dom'
import { afterEach, beforeEach, expect, it, vi } from 'vitest'

// Clerk is replaced: these tests are about our routes, not about signing in at Google.
const clerk = vi.hoisted(() => ({ userId: null }))
vi.mock('@clerk/react', () => ({
  useAuth: () => ({ isLoaded: true, isSignedIn: Boolean(clerk.userId), userId: clerk.userId }),
  useUser: () => ({ user: clerk.userId ? { firstName: 'Asha', lastName: 'Devi' } : null }),
  useClerk: () => ({ isSignedIn: Boolean(clerk.userId), signOut: vi.fn() }),
  useSignIn: () => ({ signIn: {} }),
  UserButton: () => <span>avatar</span>,
  HandleSSOCallback: () => null,
}))

const answers = { studentClass: 'Class 12', exam: 'NEET', class10: '80', income: '₹1–2 lakh', state: 'Bihar' }
const eligibility = {
  studentType: 'CLASS_12',
  targetExam: 'NEET',
  class10Pct: '80',
  incomeBand: 'FROM_1L_TO_2L',
  state: 'Bihar',
}
const draft = {
  id: 'app_1',
  status: 'DRAFT',
  academicYear: '2026-27',
  targetExam: 'NEET',
  examYear: 2027,
  draftExpiresAt: '2027-01-29T00:00:00.000Z',
  requestedNeed: 0,
  completedSteps: [],
  issues: [],
  rules: { minClass10Pct: 70, maxFamilyIncome: 30000000 },
  eligibilityCheck: eligibility,
  student: {},
  consent: null,
  education: null,
  batch: null,
  feeComponents: [],
  documents: [],
  instituteRequests: [],
  examSwitchRequests: [],
  infoRequests: [],
  statusHistory: [],
}
const consent = {
  type: 'GUARDIAN',
  method: 'OTP',
  photoConsent: true,
  acceptedAt: '2026-12-30T00:00:00.000Z',
}
const withConsent = { ...draft, completedSteps: [1], consent }

// The API, replaced by one answer per "METHOD /path". A function gets the request body.
let server
const requests = []
const signedUp = {
  'GET /students/me': {
    user: { role: 'STUDENT', phone: '+919876543210' },
    eligibility,
    waitlist: [],
  },
  'GET /applications/current': draft,
  'GET /institutes': [],
}
const answerRequest = async (request) => {
  const route = `${request.method} ${new URL(request.url).pathname.replace('/api/v1', '')}`
  const body = request.method === 'GET' ? undefined : await request.json().catch(() => undefined)
  requests.push({ route, body })
  const answer = server[route]
  if (answer === undefined || answer === null) {
    return Response.json({ message: 'Not found' }, { status: 404 })
  }
  return Response.json(typeof answer === 'function' ? answer(body) : answer)
}

// A fresh store and app, as after a page load. sessionStorage is what a refresh keeps.
const open = async (path, application) => {
  vi.resetModules()
  if (application !== undefined) server['GET /applications/current'] = application
  const { store } = await import('@/store')
  const { default: App } = await import('./App')
  render(
    <Provider store={store}>
      <MemoryRouter initialEntries={[path]}>
        <App />
      </MemoryRouter>
    </Provider>,
  )
  return store
}
const saveInTab = (state) =>
  sessionStorage.setItem(
    'sikshit-state-2',
    JSON.stringify({
      auth: { ownerId: null },
      student: { answers, wantsWaitlist: false, unfinishedAbout: null },
      ...state,
    }),
  )

const heading = (name) => screen.findByRole('heading', { level: 1, name }, { timeout: 8000 })
const websiteNavigation = () => document.querySelector('footer')

beforeEach(() => {
  clerk.userId = 'user_1'
  server = { ...signedUp }
  requests.length = 0
  vi.stubEnv('VITE_API_URL', 'http://localhost:5000/api/v1')
  vi.stubGlobal('fetch', answerRequest)
  sessionStorage.clear()
  window.scrollTo = vi.fn()
  // jsdom has none; the landing page's animations use it.
  window.IntersectionObserver = class {
    observe() {}
    unobserve() {}
    disconnect() {}
  }
})
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
  vi.unstubAllEnvs()
})

it('keeps signed-out visitors out of the dashboard', async () => {
  clerk.userId = null
  await open('/student/home')
  await heading('Sign in')
})

it('sends signed-in students from sign-up pages to their home', async () => {
  await open('/student/eligibility')
  await heading('Your dashboard')
})

it('hides the website header and footer in the application and the dashboard only', async () => {
  await open('/student/home')
  await heading('Your dashboard')
  expect(websiteNavigation()).toBeNull()
  expect(screen.getByText('avatar')).toBeTruthy()
  expect(screen.getAllByRole('link', { name: 'Back to website' })[0].getAttribute('href')).toBe('/')
  cleanup()

  await open('/terms')
  await heading('Terms & Conditions')
  expect(websiteNavigation()).not.toBeNull()
})

it.each([
  'about-you',
  'school',
  'course-fee',
  'request-institute',
  'documents',
  'income-proof',
  'story',
  'review',
])('sends /student/%s to the overview until consent is given', async (path) => {
  await open(`/student/${path}`)
  await heading(/Your application for/)
})

it('opens a later step once consent is given', async () => {
  await open('/student/school', withConsent)
  await heading('Your school and marks')
})

it('starts consent with nothing filled in, ticked or chosen', async () => {
  // Kept from an expired draft. The guardian has the student's own number, so the declaration is shown.
  const guardian = { firstName: 'Sunita', lastName: 'Devi', relationship: 'MOTHER', mobile: '+919876543210' }
  await open('/student/consent', { ...draft, student: { dob: '2010-03-12T00:00:00.000Z', guardian } })
  await heading('Your guardian’s approval')
  expect(screen.getByRole('checkbox').checked).toBe(false)
  expect(screen.getByLabelText('Guardian types their full name').value).toBe('')
  expect(screen.getByRole('button', { name: 'Yes, show photo' }).getAttribute('aria-pressed')).toBe('false')
  expect(screen.getByRole('button', { name: 'No, hide photo' }).getAttribute('aria-pressed')).toBe('false')
})

it('opens step 2 as soon as consent is saved', async () => {
  server['PUT /applications/current/consent'] = withConsent
  const guardian = { firstName: 'Sunita', lastName: 'Devi', relationship: 'MOTHER', mobile: '+919123456780' }
  await open('/student/consent', { ...draft, student: { dob: '2000-03-12T00:00:00.000Z', guardian } })
  await heading('Your consent')
  fireEvent.click(screen.getByRole('button', { name: 'No, hide photo' }))
  fireEvent.click(screen.getByRole('checkbox'))
  fireEvent.click(screen.getByRole('button', { name: 'Give consent and continue' }))
  await heading('About you')
  expect(requests.find(({ route }) => route.startsWith('PUT')).body).toEqual({
    dob: '2000-03-12',
    guardian: { ...guardian, mobile: '9123456780' },
    photoConsent: false,
    selfConsent: true,
  })
})

it('goes to step 1 when an expired draft is started again', async () => {
  server['POST /applications'] = draft
  await open('/student/application', { ...draft, status: 'EXPIRED' })
  await heading('Your draft has expired')
  fireEvent.click(screen.getByRole('button', { name: 'Start a new draft' }))
  await heading('Your guardian’s approval')
})

it('locks a submitted step, except what the verifier asked for', async () => {
  const infoRequests = [{ message: 'Wrong school', items: ['school'], repliedAt: null }]
  const application = { ...withConsent, status: 'INFO_REQUESTED', infoRequests }
  await open('/student/story', application)
  await heading('Tell sponsors your story')
  expect(screen.getByLabelText('Your story').matches(':disabled')).toBe(true)
  cleanup()

  await open('/student/school', application)
  await heading('Your school and marks')
  expect(screen.getByLabelText('School name').matches(':disabled')).toBe(false)
})

it('saves the answers given before signing up, once', async () => {
  saveInTab()
  server['GET /students/me'] = { user: { role: null, phone: null }, eligibility: null, waitlist: [] }
  server['POST /students/eligibility'] = () => {
    server['GET /students/me'] = signedUp['GET /students/me']
    return {}
  }
  await open('/student/home', null)
  await heading('Your dashboard')
  const saved = requests.filter(({ route }) => route === 'POST /students/eligibility')
  expect(saved.map(({ body }) => body)).toEqual([{ ...eligibility, class10Pct: 80, termsAccepted: true }])
})

it('does not open the student screens for another role', async () => {
  server['GET /students/me'] = { user: { role: 'DONOR', phone: null }, eligibility: null, waitlist: [] }
  await open('/student/home')
  await heading('This is not a student account')
})

it('starts sign-in with the Terms box unticked and Google disabled', async () => {
  clerk.userId = null
  await open('/student/sign-in')
  await heading('Sign in')
  const google = screen.getByRole('button', { name: 'Continue with Google' })
  expect(google.disabled).toBe(true)
  fireEvent.click(screen.getByRole('checkbox'))
  expect(google.disabled).toBe(false)
})

it('clears what this tab keeps, and the loaded data, for the next user', async () => {
  saveInTab({ auth: { ownerId: 'user_1' } })
  clerk.userId = 'user_2'
  const store = await open('/student/home')
  await heading('Your dashboard')
  await waitFor(() => expect(store.getState().auth.ownerId).toBe('user_2'))
  expect(store.getState().student.answers.exam).toBe('')
})

it('clears what this tab keeps when the user signs out', async () => {
  saveInTab({ auth: { ownerId: 'user_1' } })
  clerk.userId = null
  const store = await open('/')
  await waitFor(() => expect(store.getState().auth.ownerId).toBeNull())
  expect(store.getState().api.queries).toEqual({})
  expect(sessionStorage.getItem('sikshit-state-2')).not.toContain('NEET')
})
