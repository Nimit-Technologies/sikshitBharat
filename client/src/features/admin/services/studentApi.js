import { api } from '@/store/api'
import { getDummyProfile, updateDummyProfile } from '@/features/admin/data/student/dummyProfile'
import { getDummyGuardianConsent } from '@/features/admin/data/student/dummyGuardianConsent'
import { getDummyApplication } from '@/features/admin/data/student/dummyApplication'
import { getDummyEducation } from '@/features/admin/data/student/dummyEducation'
import { getDummyExamCourse } from '@/features/admin/data/student/dummyExamCourse'
import { getDummyFeeNeed } from '@/features/admin/data/student/dummyFeeNeed'
import { getDummyDocuments } from '@/features/admin/data/student/dummyDocuments'
import { getDummyProgress } from '@/features/admin/data/student/dummyProgress'
import { getDummySponsors } from '@/features/admin/data/student/dummySponsors'
import { getDummyHistory } from '@/features/admin/data/student/dummyHistory'

// Admin student API calls (RTK Query, same pattern as features/donor/api.js).
//
// Endpoints that the server does not have yet use `queryFn` with dummy data.
// To switch to the real API, delete the `queryFn` and uncomment the `query` line;
// the hooks and the pages using them stay the same.

// queryFn that answers with dummy data for a student, or a 404 if there is none.
const fromDummy = (getData) => async (studentId) => {
  const data = getData(studentId)
  return data ? { data } : { error: { status: 404, data: { error: 'Student not found' } } }
}

const studentApi = api.injectEndpoints({
  endpoints: (build) => ({
    getStudentProfile: build.query({
      // query: (studentId) => `/students/${studentId}/profile`,
      queryFn: fromDummy(getDummyProfile),
    }),

    updateStudentProfile: build.mutation({
      // query: ({ studentId, values }) => ({ url: `/students/${studentId}/profile`, method: 'PATCH', body: values }),
      queryFn: async ({ studentId, values }) => {
        const data = updateDummyProfile(studentId, values)
        return data ? { data } : { error: { status: 404, data: { error: 'Student not found' } } }
      },
      // Put the saved profile straight into the cached getStudentProfile result,
      // so the Profile tab and the page header show it without another request.
      async onQueryStarted({ studentId }, { dispatch, queryFulfilled }) {
        try {
          const { data } = await queryFulfilled
          dispatch(studentApi.util.updateQueryData('getStudentProfile', studentId, () => data))
        } catch {
          // The page shows the error from the mutation result.
        }
      },
    }),

    getStudentGuardianConsent: build.query({
      // query: (studentId) => `/students/${studentId}/guardian-consent`,
      queryFn: fromDummy(getDummyGuardianConsent),
    }),

    getStudentApplication: build.query({
      // query: (studentId) => `/students/${studentId}/application`,
      queryFn: fromDummy(getDummyApplication),
    }),

    getStudentEducation: build.query({
      // query: (studentId) => `/students/${studentId}/education`,
      queryFn: fromDummy(getDummyEducation),
    }),

    getStudentExamCourse: build.query({
      // query: (studentId) => `/students/${studentId}/exam-course`,
      queryFn: fromDummy(getDummyExamCourse),
    }),

    getStudentFeeNeed: build.query({
      // query: (studentId) => `/students/${studentId}/fee-need`,
      queryFn: fromDummy(getDummyFeeNeed),
    }),

    getStudentDocuments: build.query({
      // query: (studentId) => `/students/${studentId}/documents`,
      queryFn: fromDummy(getDummyDocuments),
    }),

    getStudentProgress: build.query({
      // query: (studentId) => `/students/${studentId}/progress`,
      queryFn: fromDummy(getDummyProgress),
    }),

    getStudentSponsors: build.query({
      // query: (studentId) => `/students/${studentId}/sponsors`,
      queryFn: fromDummy(getDummySponsors),
    }),

    getStudentHistory: build.query({
      // query: (studentId) => `/students/${studentId}/history`,
      queryFn: fromDummy(getDummyHistory),
    }),
  }),
})

export const {
  useGetStudentProfileQuery,
  useUpdateStudentProfileMutation,
  useGetStudentGuardianConsentQuery,
  useGetStudentApplicationQuery,
  useGetStudentEducationQuery,
  useGetStudentExamCourseQuery,
  useGetStudentFeeNeedQuery,
  useGetStudentDocumentsQuery,
  useGetStudentProgressQuery,
  useGetStudentSponsorsQuery,
  useGetStudentHistoryQuery,
} = studentApi
