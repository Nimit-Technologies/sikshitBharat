import { api } from '@/store/api'

const APPLICATION = '/applications/current'

// The student's endpoints. Forms translate their values with lib/mappers.js before calling them.
const studentApi = api
  .enhanceEndpoints({ addTagTypes: ['Me', 'Application', 'Progress', 'Funding'] })
  .injectEndpoints({
    endpoints: (build) => {
      // A change to the application. The API answers with the whole application, so it goes straight
      // into the cache: the next screen already sees it, without another request.
      const change = (method, path) =>
        build.mutation({
          query: (body) => ({ url: path, method, body }),
          onQueryStarted: async (_body, { dispatch, queryFulfilled }) => {
            try {
              const { data } = await queryFulfilled
              dispatch(studentApi.util.updateQueryData('getApplication', undefined, () => data))
            } catch {
              // The form that made the change shows the error.
            }
          },
        })
      const post = (url, invalidatesTags) =>
        build.mutation({ query: (body) => ({ url, method: 'POST', body }), invalidatesTags })

      return {
        // Eligibility and account
        checkEligibility: build.query({
          query: (body) => ({ url: '/eligibility/check', method: 'POST', body }),
        }),
        getMe: build.query({ query: () => '/students/me', providesTags: ['Me'] }),
        saveEligibility: post('/students/eligibility', ['Me', 'Application']),
        sendPhoneOtp: post('/students/phone/otp'),
        verifyPhone: post('/students/phone/verify', ['Me']),
        joinWaitlist: post('/students/waitlist', ['Me']),

        // Application. null until the first draft is started.
        getApplication: build.query({
          query: () => ({
            url: APPLICATION,
            validateStatus: ({ ok, status }) => ok || status === 404,
          }),
          transformResponse: (data, { response }) => (response.status === 404 ? null : data),
          providesTags: ['Application'],
        }),
        startApplication: change('POST', '/applications'),
        sendGuardianOtp: post(`${APPLICATION}/consent/otp`),
        saveConsent: change('PUT', `${APPLICATION}/consent`),
        saveAbout: change('PUT', `${APPLICATION}/about`),
        saveSchool: change('PUT', `${APPLICATION}/school`),
        saveCourseFee: change('PUT', `${APPLICATION}/course-fee`),
        requestInstitute: change('PUT', `${APPLICATION}/institute-request`),
        saveStory: change('PUT', `${APPLICATION}/story`),
        submitApplication: change('POST', `${APPLICATION}/submit`),
        replyToVerifier: change('POST', `${APPLICATION}/info-reply`),
        requestExamSwitch: change('POST', `${APPLICATION}/exam-switch`),

        getInstitutes: build.query({ query: (params) => ({ url: '/institutes', params }) }),

        // Documents
        uploadDocument: build.mutation({
          query: ({ type, file }) => ({
            url: `/documents/${type}`,
            method: 'POST',
            body: file,
            headers: { 'Content-Type': file.type },
          }),
          invalidatesTags: ['Application'],
        }),
        saveDocumentDetails: build.mutation({
          query: ({ type, ...body }) => ({ url: `/documents/${type}/details`, method: 'PUT', body }),
          invalidatesTags: ['Application'],
        }),

        // After enrolling
        getProgress: build.query({ query: () => '/progress', providesTags: ['Progress'] }),
        saveMonthlyUpdate: build.mutation({
          query: ({ month, ...body }) => ({ url: `/progress/${month}`, method: 'PUT', body }),
          invalidatesTags: ['Progress'],
        }),
        saveExamResult: post('/progress/outcome', ['Progress', 'Application']),
        getFunding: build.query({ query: () => '/funding', providesTags: ['Funding'] }),
        sendThankYou: build.mutation({
          query: (noteId) => ({ url: `/funding/thank-you-notes/${noteId}/send`, method: 'POST' }),
          invalidatesTags: ['Funding'],
        }),
      }
    },
  })

export const {
  useCheckEligibilityQuery,
  useLazyCheckEligibilityQuery,
  useGetMeQuery,
  useSaveEligibilityMutation,
  useSendPhoneOtpMutation,
  useVerifyPhoneMutation,
  useJoinWaitlistMutation,
  useGetApplicationQuery,
  useStartApplicationMutation,
  useSendGuardianOtpMutation,
  useSaveConsentMutation,
  useSaveAboutMutation,
  useSaveSchoolMutation,
  useSaveCourseFeeMutation,
  useRequestInstituteMutation,
  useSaveStoryMutation,
  useSubmitApplicationMutation,
  useReplyToVerifierMutation,
  useRequestExamSwitchMutation,
  useGetInstitutesQuery,
  useUploadDocumentMutation,
  useSaveDocumentDetailsMutation,
  useGetProgressQuery,
  useSaveMonthlyUpdateMutation,
  useSaveExamResultMutation,
  useGetFundingQuery,
  useSendThankYouMutation,
} = studentApi
