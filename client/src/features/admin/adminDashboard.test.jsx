// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen, waitFor, within } from '@testing-library/react'
import { Provider } from 'react-redux'
import { MemoryRouter } from 'react-router-dom'
import { afterEach, beforeEach, expect, it, vi } from 'vitest'

// Clerk is replaced: these tests are about the admin pages, not about signing in.
vi.mock('@clerk/react', () => ({
  useAuth: () => ({ isLoaded: true, isSignedIn: true, userId: 'admin_1' }),
  useUser: () => ({ user: { firstName: 'Admin', lastName: 'User' } }),
  useClerk: () => ({ isSignedIn: true, signOut: vi.fn() }),
  useSignIn: () => ({ signIn: {} }),
  UserButton: () => <span>avatar</span>,
  HandleSSOCallback: () => null,
}))

// A fresh store, app and dummy data, as after a page load.
const open = async (path) => {
  vi.resetModules()
  const { store } = await import('@/store')
  const { default: App } = await import('@/App')
  render(
    <Provider store={store}>
      <MemoryRouter initialEntries={[path]}>
        <App />
      </MemoryRouter>
    </Provider>,
  )
}

const FIND = { timeout: 8000 }
const pageTitle = (name) => screen.findByRole('heading', { level: 1, name }, FIND)

beforeEach(() => {
  sessionStorage.clear()
  window.scrollTo = vi.fn()
})
afterEach(cleanup)

it.each([
  ['/admin-dashboard', 'Overview'],
  ['/admin-dashboard/students', 'Student list'],
  ['/admin-dashboard/change-requests', 'Change requests'],
  ['/admin-dashboard/progress-review', 'Progress review'],
  ['/admin-dashboard/dropouts', 'Dropouts'],
  ['/admin-dashboard/sponsors', 'Sponsors'],
])('opens %s with its title and without the website footer', async (path, title) => {
  await open(path)
  await pageTitle(title)
  expect(document.querySelector('footer')).toBeNull()
})

it('lists the sidebar items in order, with Sponsors after Dropouts', async () => {
  await open('/admin-dashboard')
  await pageTitle('Overview')
  const labels = ['Student list', 'Change requests', 'Progress review', 'Dropouts', 'Sponsors']
  const links = screen.getAllByRole('link').map((a) => a.textContent)
  const positions = labels.map((label) => links.indexOf(label))
  expect(positions.every((p) => p >= 0)).toBe(true)
  expect([...positions].sort((a, b) => a - b)).toEqual(positions)
})

it('shows the profile tabs without Progress and Sponsors', async () => {
  await open('/admin-dashboard/students/stu_001')
  await screen.findByRole('heading', { level: 2, name: 'Ritesh Yadav' }, FIND)
  expect(screen.getAllByRole('tab').map((t) => t.textContent)).toEqual([
    'Profile',
    'Guardian and consent',
    'Application',
    'Education',
    'Exam and course',
    'Fee need',
    'Documents',
    'History',
  ])
})

it('shows a message for an unknown student', async () => {
  await open('/admin-dashboard/students/stu_999')
  await screen.findByText(/No student found/, undefined, FIND)
})

it('changes a student status from the status popup', async () => {
  await open('/admin-dashboard/students')
  const row = (await screen.findAllByText('Ritesh Yadav', undefined, FIND))[0].closest('tr')
  fireEvent.click(within(row).getByRole('button', { name: 'Under verification' }))

  const dialog = await screen.findByRole('dialog')
  const save = within(dialog).getByRole('button', { name: 'Save' })
  expect(save.disabled).toBe(true) // same status as now
  fireEvent.change(within(dialog).getByLabelText('New status'), { target: { value: 'Verified' } })
  fireEvent.click(save)

  expect(screen.queryByRole('dialog')).toBeNull()
  expect(within(row).getByRole('button', { name: 'Verified' })).toBeTruthy()
})

it('edits the profile, with validation, and shows the new name in the header', async () => {
  await open('/admin-dashboard/students/stu_001')
  fireEvent.click(await screen.findByRole('button', { name: 'Edit (on request)' }, FIND))

  const firstName = screen.getByLabelText('First name')
  fireEvent.change(firstName, { target: { value: ' ' } })
  fireEvent.click(screen.getByRole('button', { name: 'Save changes' }))
  expect(await screen.findByText('First name is required')).toBeTruthy()

  fireEvent.change(firstName, { target: { value: 'Rohit' } })
  expect(screen.queryByText('First name is required')).toBeNull()
  fireEvent.click(screen.getByRole('button', { name: 'Save changes' }))

  await screen.findByRole('heading', { level: 2, name: 'Rohit Yadav' }, FIND)
  expect(screen.getByRole('button', { name: 'Edit (on request)' })).toBeTruthy()
})

it('pages through the change requests', async () => {
  await open('/admin-dashboard/change-requests')
  await screen.findByText('Showing 1–10 of 12', undefined, FIND)
  fireEvent.click(screen.getByRole('button', { name: 'Next' }))
  expect(screen.getByText('Showing 11–12 of 12')).toBeTruthy()
})

it('filters the sponsors list by funding', async () => {
  await open('/admin-dashboard/sponsors')
  await screen.findByText('Showing 1–10 of 19', undefined, FIND)
  fireEvent.change(screen.getByLabelText('Funding'), { target: { value: 'Fully funded' } })
  expect(screen.getByText('Showing 1–8 of 8')).toBeTruthy()
})

it('opens dropout details with the status history', async () => {
  await open('/admin-dashboard/dropouts/stu_008')
  await screen.findByText('Enrolled → Dropped', undefined, FIND)
  expect(screen.getByRole('heading', { level: 2, name: 'Pooja Meena' })).toBeTruthy()
})

it('opens the progress review on the newest month that has updates', async () => {
  await open('/admin-dashboard/progress-review')
  const month = await screen.findByLabelText('Month', undefined, FIND)
  await waitFor(() => expect(month.value).toBe('2026-12'))
  expect(screen.queryByText('No monthly updates match these filters.')).toBeNull()
})

it('keeps "Set status" in step with the status popup', async () => {
  await open('/admin-dashboard/progress-review/stu_006')
  const select = await screen.findByLabelText('Set status', undefined, FIND)
  const next = select.value === 'Dropped' ? 'Active' : 'Dropped'
  fireEvent.click(screen.getByRole('button', { name: select.value }))
  const dialog = await screen.findByRole('dialog')
  fireEvent.change(within(dialog).getByLabelText('New status'), { target: { value: next } })
  fireEvent.click(within(dialog).getByRole('button', { name: 'Save' }))
  expect(screen.getByLabelText('Set status').value).toBe(next)
})

it('opens the phone menu as a dialog that Escape closes', async () => {
  await open('/admin-dashboard')
  await pageTitle('Overview')
  fireEvent.click(screen.getByRole('button', { name: 'Open menu' }))
  const menu = await screen.findByRole('dialog', { name: 'Menu' })
  fireEvent.keyDown(menu, { key: 'Escape' })
  await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull())
})

it('exports names that look like formulas as plain text', async () => {
  let blob
  URL.createObjectURL = (b) => ((blob = b), 'blob:csv')
  URL.revokeObjectURL = vi.fn()
  const click = vi.spyOn(HTMLAnchorElement.prototype, 'click').mockImplementation(() => {})
  const { exportCsv } = await import('@/features/admin/lib/exportCsv')
  exportCsv('students', [{ header: 'Name', value: (r) => r.name }], [{ name: '=1+1' }, { name: 'Das, A' }])
  const text = await new Promise((resolve) => {
    const reader = new FileReader()
    reader.onload = () => resolve(reader.result)
    reader.readAsText(blob)
  })
  expect(text.split('\r\n').slice(1)).toEqual(["'=1+1", '"Das, A"'])
  expect(click).toHaveBeenCalledOnce()
  click.mockRestore()
})
