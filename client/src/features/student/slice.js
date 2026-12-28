import { createSlice } from '@reduxjs/toolkit'
import { sampleDraft } from '@/features/student/data/sampleStudent'

// The application draft, shared by every student screen. Kept in memory until the API is connected.
const studentSlice = createSlice({
  name: 'student',
  initialState: { ...sampleDraft, completedSteps: [] },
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
})

export const { saveSection, completeStep, resetProgress } = studentSlice.actions
export const selectStudent = (state) => state.student
export default studentSlice.reducer
