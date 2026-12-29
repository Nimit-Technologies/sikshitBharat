import { createSlice } from '@reduxjs/toolkit'

// The signed-in user's account, for every role. useAccount adds the name and email from Clerk.
// `ownerId` is the Clerk user this tab's saved work belongs to.
const initialState = { account: { mobile: '' }, ownerId: null }

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    saveAccount: (state, { payload }) => {
      Object.assign(state.account, payload)
    },
    setOwner: (state, { payload: userId }) => {
      state.ownerId = userId
    },
    // Every slice with a user's own data clears itself on this action.
    endSession: () => initialState,
  },
})

export const { saveAccount, setOwner, endSession } = authSlice.actions
export const selectAccount = (state) => state.auth.account
export const selectOwnerId = (state) => state.auth.ownerId
export default authSlice.reducer
