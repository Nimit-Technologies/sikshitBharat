import { createSlice } from '@reduxjs/toolkit'
import { endSession } from '@/features/auth/slice'
import { emptyDraft } from '@/features/student/data/emptyDraft'

// The application draft, shared by every student screen. store/savedState.js keeps it in this
// browser tab until the API is connected.
const initialState = { ...emptyDraft, completedSteps: [] }

const studentSlice = createSlice({
  name: 'student',
  initialState,
  reducers: {
    saveSection: (state, { payload: { section, values } }) => {
      Object.assign(state[section], values)
    },
    completeStep: (state, { payload: stepId }) => {
      if (!state.completedSteps.includes(stepId)) state.completedSteps.push(stepId)
    },
    resetProgress: (state) => {
      state.completedSteps = []
    },
  },
  extraReducers: (builder) => {
    builder.addCase(endSession, () => initialState)
  },
})

export const { saveSection, completeStep, resetProgress } = studentSlice.actions
export const selectStudent = (state) => state.student
export default studentSlice.reducer
