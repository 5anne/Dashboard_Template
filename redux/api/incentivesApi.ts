import { baseApi } from "./baseApi";

export const incentivesApi = baseApi.injectEndpoints({
    endpoints: (builder) => ({
        createIncentives: builder.mutation({
            query: (formData) => ({
                url: `/incentives`,
                method: 'POST',
                body: formData
            }),
            invalidatesTags: ["incentives"]
        }),
        getAllIncentives: builder.query({
            query: () => ({
                url: `/incentives`,
                method: 'GET'
            }),
            providesTags: ["incentives"]
        }),
        getIncentivesDetails: builder.query({
            query: (id) => ({
                url: `/incentives/${id}`,
                method: 'GET'
            }),
            providesTags: ["incentives"]
        }),
        updateIncentives: builder.mutation({
            query: ({ id, formData }) => ({
                url: `/incentives/${id}`,
                method: 'PATCH',
                body: formData
            }),
            invalidatesTags: ["incentives"]
        }),
        deleteIncentives: builder.mutation({
            query: (id) => ({
                url: `/incentives/${id}`,
                method: 'DELETE',
            }),
            invalidatesTags: ["incentives"]
        }),
    }),
});

export const {
    useCreateIncentivesMutation,
    useGetAllIncentivesQuery,
    useGetIncentivesDetailsQuery,
    useUpdateIncentivesMutation,
    useDeleteIncentivesMutation,
} = incentivesApi;