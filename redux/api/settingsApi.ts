import { baseApi } from "./baseApi";

export const settingsApi = baseApi.injectEndpoints({
    endpoints: (builder) => ({
        getMyProfile: builder.query({
            query: () => ({
                url: `/auth/profile`,
                method: 'GET',
            }),
            providesTags: ["profile"]
        }),
        updateMyProfile: builder.mutation({
            query: (formData) => ({
                url: `/auth/set-profile`,
                method: 'PUT',
                body: formData
            }),
            invalidatesTags: ["profile"]
        }),
    }),
})

export const { useGetMyProfileQuery, useUpdateMyProfileMutation } = settingsApi;