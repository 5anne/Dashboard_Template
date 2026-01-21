import { baseApi } from "./baseApi";

export const minCartValueApi = baseApi.injectEndpoints({
    endpoints: (builder) => ({
        createMinCartValue: builder.mutation({
            query: (formData) => ({
                url: `/cartValue`,
                method: 'POST',
                body: formData
            }),
            invalidatesTags: ["cartValue"]
        }),
        getAllCartValues: builder.query({
            query: () => ({
                url: `/cartValue`,
                method: 'GET'
            }),
            providesTags: ["cartValue"]
        }),
        getCartValueDetails: builder.query({
            query: (branchId) => ({
                url: `/cartValue/get-by-branch/${branchId}`,
                method: 'GET'
            }),
            providesTags: ["cartValue"]
        }),
        updateCartValue: builder.mutation({
            query: ({ id, formData }) => ({
                url: `/cartValue/${id}`,
                method: 'PATCH',
                body: formData
            }),
            invalidatesTags: ["cartValue"]
        }),
        deleteCartValue: builder.mutation({
            query: (id) => ({
                url: `/cartValue/${id}`,
                method: 'DELETE',
            }),
            invalidatesTags: ["cartValue"]
        }),
    }),
});

export const {
    useCreateMinCartValueMutation,
    useGetAllCartValuesQuery,
    useGetCartValueDetailsQuery,
    useUpdateCartValueMutation,
    useDeleteCartValueMutation
} = minCartValueApi;