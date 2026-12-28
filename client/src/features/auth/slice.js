import { createSlice } from '@reduxjs/toolkit'

// The signed-in user's account, for every role. Sample data until Clerk and the API are connected.
const authSlice = createSlice({
  name: 'auth',
  initialState: { account: { email: 'ravi.k@gmail.com', mobile: '98765 43210' } },
  reducers: {
    saveAccount: (state, { payload }) => {
      Object.assign(state.account, payload)
    },
  },
})

export const { saveAccount } = authSlice.actions
export const selectAccount = (state) => state.auth.account
export default authSlice.reducer
