import { configureStore } from '@reduxjs/toolkit'
import authReducer from '@/features/auth/slice'
import studentReducer from '@/features/student/slice'
import { api } from './api'
import { loadState, saveState } from './savedState'

// Add a feature's slice here when it has state of its own (features/<name>/slice.js).
export const store = configureStore({
  reducer: {
    [api.reducerPath]: api.reducer,
    auth: authReducer,
    student: studentReducer,
  },
  middleware: (getDefault) => getDefault().concat(api.middleware),
  preloadedState: loadState(),
})

store.subscribe(() => {
  const { auth, student } = store.getState()
  saveState({ auth, student })
})
