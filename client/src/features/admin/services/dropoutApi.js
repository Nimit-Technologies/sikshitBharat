import { api } from '@/store/api'
import { getDummyDropout, getDummyDropouts } from '@/features/admin/data/student/dummyDropouts'

// Admin dropout API calls (RTK Query, same pattern as studentApi.js).
//
// The server does not have these endpoints yet, so they use `queryFn` with dummy data.
// To switch to the real API, delete the `queryFn` and uncomment the `query` line;
// the hooks and the pages using them stay the same.
// The details page reuses useGetStudentHistoryQuery from studentApi.js for the status history.

const dropoutApi = api.injectEndpoints({
  endpoints: (build) => ({
    getDropouts: build.query({
      // query: () => '/dropouts',
      queryFn: async () => ({ data: getDummyDropouts() }),
    }),

    getDropout: build.query({
      // query: (studentId) => `/dropouts/${studentId}`,
      queryFn: async (studentId) => {
        const data = getDummyDropout(studentId)
        return data ? { data } : { error: { status: 404, data: { error: 'Dropout not found' } } }
      },
    }),
  }),
})

export const { useGetDropoutsQuery, useGetDropoutQuery } = dropoutApi
