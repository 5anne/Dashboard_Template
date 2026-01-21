import { baseApi } from "./baseApi";

export const userApi = baseApi.injectEndpoints({
    endpoints: (builder) => ({
        getAllCustomers: builder.query({
            query: ({ currentPage, searchTerm, branchId, statusType }) => ({
                url: `/users/customers-for-branch/?page=${currentPage}&limit=10&searchTerm=${searchTerm}&branchId=${branchId}&statusType=${statusType}`,
                method: "GET",
            }),
            providesTags: ["user"],
        }),
        getAllAgents: builder.query({
            query: ({ branchId }) => ({
                url: `/users/all-agents?branchId=${branchId}`,
                method: "GET",
            }),
            providesTags: ["user"],
        }),
        getAllDrivers: builder.query({
            query: ({ currentPage, limit }) => ({
                url: `/users/all-drivers?page=${currentPage}&limit=${limit}`,
                method: 'GET'
            }),
            providesTags: ["user"]
        }),
        AssignDriver: builder.mutation({
            query: ({ formData }) => ({
                url: `/order/assign-delivery-to-driver`,
                method: 'POST',
                body: formData
            }),
            invalidatesTags: ["user"]
        }),
        updateUser: builder.mutation({
            query: ({ id, body }) => ({
                url: `/users/update-user/${id}`,
                method: 'PATCH',
                body: body
            }),
            invalidatesTags: ["user"]
        }),
    }),
});

export const {
    useGetAllCustomersQuery,
    useGetAllAgentsQuery,
    useGetAllDriversQuery,
    useAssignDriverMutation,
    useUpdateUserMutation
} = userApi;