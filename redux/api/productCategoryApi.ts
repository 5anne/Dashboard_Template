import { baseApi } from "./baseApi";

export const productCategoryApi = baseApi.injectEndpoints({
    endpoints: (builder) => ({
        createProductCategory: builder.mutation({
            query: (formData) => ({
                url: `/productCategory`,
                method: 'POST',
                body: formData
            }),
            invalidatesTags: ["productCategory"]
        }),
        getAllProductCategories: builder.query({
            query: ({ branchId }) => ({
                url: `/productCategory/${branchId}`,
                method: 'GET'
            }),
            providesTags: ["productCategory"]
        }),
        updateProductCategory: builder.mutation({
            query: ({ id, formData }) => ({
                url: `/productCategory/${id}`,
                method: 'PATCH',
                body: formData
            }),
            invalidatesTags: ["productCategory"]
        }),
        deleteProductCategory: builder.mutation({
            query: (id) => ({
                url: `/productCategory/${id}`,
                method: 'DELETE',
            }),
            invalidatesTags: ["productCategory"]
        }),
    }),
});

export const {
    useCreateProductCategoryMutation,
    useGetAllProductCategoriesQuery,
    useUpdateProductCategoryMutation,
    useDeleteProductCategoryMutation
} = productCategoryApi;