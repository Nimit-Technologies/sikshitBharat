import { configureStore } from '@reduxjs/toolkit'
import authReducer from '@/features/auth/slice'
import studentReducer from '@/features/student/slice'
import { api } from './api'

// Add a feature's slice here when it has state of its own (features/<name>/slice.js).
export const store = configureStore({
  reducer: {
    [api.reducerPath]: api.reducer,
    auth: authReducer,
    student: studentReducer,
  },
  middleware: (getDefault) => getDefault().concat(api.middleware),
})
