import { baseApi } from "./baseApi";

export const bannerApi = baseApi.injectEndpoints({
    endpoints: (builder) => ({
        createBanner: builder.mutation({
            query: (formData) => ({
                url: `/banner`,
                method: 'POST',
                body: formData
            }),
            invalidatesTags: ["banner"]
        }),
        getBanner: builder.query({
            query: ({ id }) => ({
                url: `/banner/${id}`,
                method: 'GET'
            }),
            providesTags: ["banner"]
        }),
    }),
});

export const {
    useCreateBannerMutation,
    useGetBannerQuery,
} = bannerApi;