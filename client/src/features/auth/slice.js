import { createSlice } from '@reduxjs/toolkit'

// `ownerId` is the Clerk user this tab's saved work belongs to.
const initialState = { ownerId: null }

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setOwner: (state, { payload: userId }) => {
      state.ownerId = userId
    },
    // Every slice with a user's own data clears itself on this action.
    endSession: () => initialState,
  },
})

export const { setOwner, endSession } = authSlice.actions
export const selectOwnerId = (state) => state.auth.ownerId
export default authSlice.reducer
