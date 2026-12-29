import { StrictMode } from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { ClerkProvider } from '@clerk/react'
import { shadcn } from '@clerk/ui/themes'
import { Provider } from 'react-redux'
import App from './App'
import AuthTokenBridge from './features/auth/AuthTokenBridge'
import ErrorBoundary from './shared/components/common/errorBoundary'
import { store } from './store'
import './index.css'

const clerkKey = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY
if (!clerkKey) throw new Error('Missing VITE_CLERK_PUBLISHABLE_KEY in client/.env')

const root = (
  <ErrorBoundary>
    <BrowserRouter>
      <ClerkProvider publishableKey={clerkKey} appearance={{ theme: shadcn }}>
        <AuthTokenBridge />
        <Provider store={store}>
          <App />
        </Provider>
      </ClerkProvider>
    </BrowserRouter>
  </ErrorBoundary>
)

ReactDOM.createRoot(document.getElementById('root')).render(
  import.meta.env.MODE === 'development' ? <StrictMode>{root}</StrictMode> : root,
)
