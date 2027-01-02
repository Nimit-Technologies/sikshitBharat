import { createSlice } from '@reduxjs/toolkit'
import { endSession } from '@/features/auth/slice'
import { emptyAnswers } from '@/features/student/data/emptyAnswers'

// What the server does not have yet. Everything else comes from api.js, through useStudent.
//   answers:         the eligibility check, done before signing up
//   wantsWaitlist:   chose "Tell me when one is added" before signing up
//   unfinishedAbout: step 2, left half filled in
// store/savedState.js keeps it in this browser tab.
const initialState = { answers: emptyAnswers, wantsWaitlist: false, unfinishedAbout: null }

const studentSlice = createSlice({
  name: 'student',
  initialState,
  reducers: {
    saveAnswers: (state, { payload: answers }) => {
      state.answers = answers
      state.wantsWaitlist = false
    },
    setWantsWaitlist: (state, { payload }) => {
      state.wantsWaitlist = payload
    },
    setUnfinishedAbout: (state, { payload: values }) => {
      state.unfinishedAbout = values
    },
  },
  extraReducers: (builder) => {
    builder.addCase(endSession, () => initialState)
  },
})

export const { saveAnswers, setWantsWaitlist, setUnfinishedAbout } = studentSlice.actions
export const selectStudent = (state) => state.student
export default studentSlice.reducer
