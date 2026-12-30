import { api } from '@/store/api'
import { getDummyProgressReview } from '@/features/admin/data/student/dummyProgressReview'

// Admin progress review API calls (RTK Query, same pattern as studentApi.js).
//
// The server does not have this endpoint yet, so it uses `queryFn` with dummy data.
// To switch to the real API, delete the `queryFn` and uncomment the `query` line;
// the hook and the page using it stay the same.
// The details page reuses useGetStudentProgressQuery and useGetStudentExamCourseQuery from studentApi.js.

const progressReviewApi = api.injectEndpoints({
  endpoints: (build) => ({
    getProgressReview: build.query({
      // query: () => '/progress-review',
      queryFn: async () => ({ data: getDummyProgressReview() }),
    }),
  }),
})

export const { useGetProgressReviewQuery } = progressReviewApi
