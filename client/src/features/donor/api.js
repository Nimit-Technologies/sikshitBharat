import { api } from '@/store/api'

// Example feature API: copy this shape for other features.
const donorApi = api.injectEndpoints({
  endpoints: (build) => ({
    getDonorMe: build.query({ query: () => '/donors/me' }),
  }),
})

export const { useGetDonorMeQuery } = donorApi
