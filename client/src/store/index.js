import { configureStore } from '@reduxjs/toolkit'
import { api } from './api'

// Add a feature's slice here when it has state of its own (features/<name>/slice.js).
export const store = configureStore({
  reducer: {
    [api.reducerPath]: api.reducer,
  },
  middleware: (getDefault) => getDefault().concat(api.middleware),
})
