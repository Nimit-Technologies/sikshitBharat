import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { ClerkProvider } from '@clerk/react'
import { shadcn } from '@clerk/ui/themes'
import { Provider as ReduxProvider } from 'react-redux'
import { store } from '@/store'
import AuthTokenBridge from '@/features/auth/AuthTokenBridge'
import App from './App.jsx'
import './index.css'

const clerkKey = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY
if (!clerkKey) throw new Error('Missing VITE_CLERK_PUBLISHABLE_KEY in client/.env')

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ClerkProvider publishableKey={clerkKey} appearance={{ theme: shadcn }}>
      <AuthTokenBridge />
      <ReduxProvider store={store}>
        <App />
      </ReduxProvider>
    </ClerkProvider>
  </StrictMode>,
)
