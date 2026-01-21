import { baseApi } from "./baseApi";

export const livePhotoApi = baseApi.injectEndpoints({
    endpoints: (builder) => ({
        addLivePhotoCategory: builder.mutation({
            query: (formData) => ({
                url: `/livePhotoCategory`,
                method: 'POST',
                body: formData
            }),
            invalidatesTags: ["photoCategory"]
        }),
        getAllLivePhotoCategories: builder.query({
            query: ({ branchId }) => ({
                url: `/livePhotoCategory/${branchId}`,
                method: 'GET'
            }),
            providesTags: ["photoCategory"]
        }),
        getSingleLivePhotoCategory: builder.query({
            query: (id) => ({
                url: `/livePhotoCategory/category-details/${id}`,
                method: 'GET'
            }),
            providesTags: ["photoCategory"]
        }),
        updateLivePhotoCategroy: builder.mutation({
            query: ({ id, formData }) => ({
                url: `/livePhotoCategory/${id}`,
                method: 'PATCH',
                body: formData
            }),
            invalidatesTags: ["photoCategory"]
        }),
        deleteLivePhotoCategroy: builder.mutation({
            query: (id) => ({
                url: `/livePhotoCategory/${id}`,
                method: 'DELETE',
            }),
            invalidatesTags: ["photoCategory"]
        }),
        addLivePhoto: builder.mutation({
            query: ({ id, formData }) => ({
                url: `/livePhoto/upload-photo/${id}`,
                method: 'POST',
                body: formData
            }),
            invalidatesTags: ["photoCategory"]
        }),
    }),
});

export const {
    useAddLivePhotoCategoryMutation,
    useGetAllLivePhotoCategoriesQuery,
    useGetSingleLivePhotoCategoryQuery,
    useUpdateLivePhotoCategroyMutation,
    useDeleteLivePhotoCategroyMutation,
    useAddLivePhotoMutation
} = livePhotoApi;