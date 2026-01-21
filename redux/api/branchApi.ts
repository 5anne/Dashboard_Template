import { baseApi } from "./baseApi";

export const branchApi = baseApi.injectEndpoints({
    endpoints: (builder) => ({
        createBranch: builder.mutation({
            query: (formData) => ({
                url: `/branch`,
                method: 'POST',
                body: formData
            }),
            invalidatesTags: ["branch"]
        }),
        getAllBranches: builder.query({
            query: () => ({
                url: `/branch`,
                method: 'GET'
            }),
            providesTags: ["branch"]
        }),
        getBranchDetails: builder.query({
            query: ({ id }) => ({
                url: `/branch/${id}`,
                method: 'GET'
            }),
            providesTags: ["branch"]
        }),
        updateBranch: builder.mutation({
            query: ({ id, formData }) => ({
                url: `/branch/${id}`,
                method: 'PATCH',
                body: formData
            }),
            invalidatesTags: ["branch"]
        }),
        deleteBranch: builder.mutation({
            query: (id) => ({
                url: `/branch/${id}`,
                method: 'DELETE',
            }),
            invalidatesTags: ["branch"]
        }),
    }),
});

export const {
    useCreateBranchMutation,
    useGetAllBranchesQuery,
    useGetBranchDetailsQuery,
    useUpdateBranchMutation,
    useDeleteBranchMutation
} = branchApi;