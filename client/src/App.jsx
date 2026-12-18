import { ClerkProvider } from '@clerk/react'
import { shadcn } from '@clerk/ui/themes'
import { Provider as ReduxProvider } from 'react-redux'
import { RouterProvider } from 'react-router-dom'
import { store } from '@/store'
import { router } from '@/routes'
import AuthTokenBridge from '@/features/auth/AuthTokenBridge'

const clerkKey = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY
if (!clerkKey) throw new Error('Missing VITE_CLERK_PUBLISHABLE_KEY in client/.env')

export default function App() {
  return (
    <ClerkProvider publishableKey={clerkKey} appearance={{ theme: shadcn }}>
      <AuthTokenBridge />
      <ReduxProvider store={store}>
        <RouterProvider router={router} />
      </ReduxProvider>
    </ClerkProvider>
  )
}
