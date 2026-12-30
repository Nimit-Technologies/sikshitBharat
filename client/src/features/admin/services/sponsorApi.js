import { api } from '@/store/api'
import { getDummySponsorList } from '@/features/admin/data/student/dummySponsors'

// Admin sponsors API calls (RTK Query, same pattern as studentApi.js).
//
// The server does not have this endpoint yet, so it uses `queryFn` with dummy data.
// To switch to the real API, delete the `queryFn` and uncomment the `query` line;
// the hook and the page using it stay the same.
// The details page reuses useGetStudentSponsorsQuery from studentApi.js.

const sponsorApi = api.injectEndpoints({
  endpoints: (build) => ({
    getSponsorList: build.query({
      // query: () => '/sponsors',
      queryFn: async () => ({ data: getDummySponsorList() }),
    }),
  }),
})

export const { useGetSponsorListQuery } = sponsorApi
