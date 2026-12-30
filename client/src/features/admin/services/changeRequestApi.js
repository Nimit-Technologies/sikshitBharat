import { api } from '@/store/api'
import {
  getDummyChangeRequest,
  getDummyChangeRequests,
} from '@/features/admin/data/student/dummyChangeRequests'

// Admin change request API calls (RTK Query, same pattern as studentApi.js).
//
// The server does not have these endpoints yet, so they use `queryFn` with dummy data.
// To switch to the real API, delete the `queryFn` and uncomment the `query` line;
// the hooks and the pages using them stay the same.

const changeRequestApi = api.injectEndpoints({
  endpoints: (build) => ({
    getChangeRequests: build.query({
      // query: () => '/change-requests',
      queryFn: async () => ({ data: getDummyChangeRequests() }),
    }),

    getChangeRequest: build.query({
      // query: (requestId) => `/change-requests/${requestId}`,
      queryFn: async (requestId) => {
        const data = getDummyChangeRequest(requestId)
        return data ? { data } : { error: { status: 404, data: { error: 'Change request not found' } } }
      },
    }),
  }),
})

export const { useGetChangeRequestsQuery, useGetChangeRequestQuery } = changeRequestApi
