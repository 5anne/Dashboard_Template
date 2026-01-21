import { baseApi } from "./baseApi";

export const productApi = baseApi.injectEndpoints({
    endpoints: (builder) => ({
        getAllOrders: builder.query({
            query: ({ branchId }) => ({
                url: `/order/all-daily-orders/admin?branchId=${branchId}`,
                method: 'GET'
            }),
            providesTags: ["order"]
        }),
        getOrderDetails: builder.query({
            query: ({ id }) => ({
                url: `/order/${id}`,
                method: 'GET'
            }),
            providesTags: ["order"]
        }),
        getAllSales: builder.query({
            query: ({ currentPage, branchId, startDate, endDate }) => ({
                url: `/order/superAdmin/sales-history?page=${currentPage}&limit=10&branchId=${branchId}&startDate=${startDate}&endDate=${endDate}`,
                method: 'GET'
            }),
            providesTags: ["order"]
        }),
    }),
});

export const {
    useGetAllOrdersQuery,
    useGetOrderDetailsQuery,
    useGetAllSalesQuery
} = productApi;