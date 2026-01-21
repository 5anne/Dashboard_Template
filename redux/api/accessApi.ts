import { baseApi } from "./baseApi";

export const accessApi = baseApi.injectEndpoints({
    endpoints: (builder) => ({
        createUser: builder.mutation({
            query: (formData) => ({
                url: `/users/user-create`,
                method: 'POST',
                body: formData
            }),
            invalidatesTags: ["access"]
        }),
        getAllUsers: builder.query({
            query: (currentPage) => ({
                url: `/users/?page=${currentPage}&limit=5`,
                method: 'GET'
            }),
            providesTags: ["access"]
        }),
        getUserDetails: builder.query({
            query: (id) => ({
                url: `/users/single/${id}`,
                method: 'GET'
            }),
            providesTags: ["access"]
        }),
        updateUser: builder.mutation({
            query: ({ id, formData }) => ({
                url: `/users/update-user/${id}`,
                method: 'PATCH',
                body: formData
            }),
            invalidatesTags: ["access"]
        }),
        blockUser: builder.mutation({
            query: (id) => ({
                url: `/users/block-user/${id}`,
                method: 'PATCH',
            }),
            invalidatesTags: ["access"]
        }),
        deleteUser: builder.mutation({
            query: (id) => ({
                url: `/users/delete-user/${id}`,
                method: 'DELETE',
            }),
            invalidatesTags: ["access"]
        }),
    }),
});

export const {
    useCreateUserMutation,
    useGetAllUsersQuery,
    useGetUserDetailsQuery,
    useUpdateUserMutation,
    useBlockUserMutation,
    useDeleteUserMutation
} = accessApi;