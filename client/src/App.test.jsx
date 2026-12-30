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

// A fresh store and app, as after a page load. sessionStorage is what a refresh keeps.
const open = async (path, prepare) => {
  vi.resetModules()
  const { store } = await import('@/store')
  const { saveSection, completeStep } = await import('@/features/student/slice')
  const { saveAccount } = await import('@/features/auth/slice')
  const { default: App } = await import('./App')
  prepare?.({ store, saveSection, completeStep, saveAccount })
  render(
    <Provider store={store}>
      <MemoryRouter initialEntries={[path]}>
        <App />
      </MemoryRouter>
    </Provider>,
  )
  return store
}

const signedUp = ({ store, saveSection, saveAccount }) => {
  store.dispatch(saveSection({ section: 'eligibility', values: answers }))
  store.dispatch(saveAccount({ mobile: '9876543210' }))
}
const withConsent = (tools) => {
  signedUp(tools)
  tools.store.dispatch(tools.completeStep(1))
}

const heading = (name) => screen.findByRole('heading', { level: 1, name }, { timeout: 8000 })
const websiteNavigation = () => document.querySelector('footer')

beforeEach(() => {
  clerk.userId = 'user_1'
  sessionStorage.clear()
  window.scrollTo = vi.fn()
  // jsdom has none; the landing page's animations use it.
  window.IntersectionObserver = class {
    observe() {}
    unobserve() {}
    disconnect() {}
  }
})
afterEach(cleanup)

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
  await open(`/student/${path}`, signedUp)
  await heading(/Your application for/)
})

it('opens a later step once consent is given', async () => {
  await open('/student/school', withConsent)
  await heading('Your school and marks')
})

it('starts consent with nothing filled in, ticked or chosen', async () => {
  await open('/student/consent', (tools) => {
    signedUp(tools)
    tools.store.dispatch(
      tools.saveSection({
        section: 'consent',
        values: { dateOfBirth: '12/03/2010', guardianMobile: '9876543210' },
      }),
    )
  })
  await heading('Your guardian’s approval')
  // Same number as the student's own, so the guardian's declaration is shown.
  expect(screen.getByRole('checkbox').checked).toBe(false)
  expect(screen.getByLabelText('Guardian types their full name').value).toBe('')
  expect(screen.getByRole('button', { name: 'Yes, show photo' }).getAttribute('aria-pressed')).toBe('false')
  expect(screen.getByRole('button', { name: 'No, hide photo' }).getAttribute('aria-pressed')).toBe('false')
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

it('keeps the draft after a refresh, and clears it for the next user', async () => {
  const first = await open('/student/school', withConsent)
  await heading('Your school and marks')
  await waitFor(() => expect(first.getState().auth.ownerId).toBe('user_1'))
  cleanup()

  await open('/student/school')
  await heading('Your school and marks')
  cleanup()

  clerk.userId = 'user_2'
  const next = await open('/student/home')
  await heading('Your dashboard')
  await waitFor(() => expect(next.getState().auth.ownerId).toBe('user_2'))
  expect(next.getState().student.completedSteps).toEqual([])
  expect(next.getState().student.eligibility.exam).toBe('')
})

it('clears the draft when the user signs out', async () => {
  await open('/student/school', withConsent)
  await heading('Your school and marks')
  cleanup()

  clerk.userId = null
  const store = await open('/')
  await waitFor(() => expect(store.getState().auth.ownerId).toBeNull())
  expect(store.getState().student.completedSteps).toEqual([])
  expect(sessionStorage.getItem('sikshit-state-1')).not.toContain('NEET')
})
