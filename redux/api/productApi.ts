import { baseApi } from "./baseApi";

export const productApi = baseApi.injectEndpoints({
    endpoints: (builder) => ({
        createProduct: builder.mutation({
            query: ({ formData }) => ({
                url: `/product`,
                method: 'POST',
                body: formData
            }),
            invalidatesTags: ["product"]
        }),
        getAllProducts: builder.query({
            query: ({ branchId, currentPage, searchTerm, category }) => ({
                url: `/product/${branchId}?page=${currentPage}&limit=10&searchTerm=${searchTerm}&category=${category}`,
                method: 'GET'
            }),
            providesTags: ["product"]
        }),
        getProductDetails: builder.query({
            query: ({ productId }) => ({
                url: `/product/details/${productId}`,
                method: 'GET'
            }),
            providesTags: ["product"]
        }),
        updateProduct: builder.mutation({
            query: ({ productId, formData }) => ({
                url: `/product/${productId}`,
                method: 'PATCH',
                body: formData
            }),
            invalidatesTags: ["product"]
        }),
        deleteProduct: builder.mutation({
            query: ({ productId }) => ({
                url: `/product/${productId}`,
                method: 'DELETE',
            }),
            invalidatesTags: ["product"]
        }),
        getAllReturnedProducts: builder.query({
            query: ({ branchId, productCategoryId, startDate, endDate }) => ({
                url: `/order/superAdmin/total-assigned-returned-products?branchId=${branchId}&productCategoryId=${productCategoryId}&startDate=${startDate}&endDate=${endDate}`,
                method: 'GET'
            }),
            providesTags: ["product"]
        }),
        getAllDispatchedProducts: builder.query({
            query: ({ branchId, productCategoryId }) => ({
                url: `/order/daily-dispatch/admin?branchId=${branchId}&productCategoryId=${productCategoryId}`,
                method: 'GET'
            }),
            providesTags: ["product"]
        }),
        acceptProduct: builder.mutation({
            query: ({ productId }) => ({
                url: `/order/products/${productId}/accept`,
                method: 'PUT'
            }),
            invalidatesTags: ["product"]
        }),
        rejectProduct: builder.mutation({
            query: ({ productId }) => ({
                url: `/order/products/${productId}/rejectByAdmin`,
                method: 'PUT'
            }),
            invalidatesTags: ["product"]
        }),
    }),
});

export const {
    useCreateProductMutation,
    useGetAllProductsQuery,
    useGetProductDetailsQuery,
    useUpdateProductMutation,
    useDeleteProductMutation,
    useGetAllReturnedProductsQuery,
    useGetAllDispatchedProductsQuery,
    useAcceptProductMutation,
    useRejectProductMutation
} = productApi;