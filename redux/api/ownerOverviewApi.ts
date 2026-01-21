import { baseApi } from "./baseApi";

export const ownerOverviewApi = baseApi.injectEndpoints({
    endpoints: (builder) => ({
        getOwnerOverview: builder.query({
            query: ({ startDate, endDate, type }) => ({
                url: `/owner/overview/?startDate=${startDate}&endDate=${endDate}&type=${type}`,
                method: "GET",
            }),
            providesTags: ["overview"],
        }),
        getEarningReports: builder.query({
            query: ({ dataType, filter }) => ({
                url: `/owner/earning-reports/?dataType=${dataType}&filter=${filter}`,
                method: "GET",
            }),
            providesTags: ["overview"],
        }),
        getProductCalculations: builder.query({
            query: ({ startDate, endDate }) => ({
                url: `/owner/product-calculations?startDate=${startDate}&endDate=${endDate}`,
                method: "GET",
            }),
            providesTags: ["overview"],
        }),
        getProfitCalculations: builder.query({
            query: ({ currentPage, startDate, endDate, branchId, type }) => ({
                url: `/owner/highestSellingProducts?page=${currentPage}&limit=10&startDate=${startDate}&endDate=${endDate}&branchId=${branchId}&type=${type}`,
                method: "GET",
            }),
            providesTags: ["overview"],
        }),
        getTonnage: builder.query({
            query: ({ branchId, filter }) => ({
                url: `/owner/tonnage-calculaton?branchId=${branchId}&filter=${filter}`,
                method: "GET",
            }),
            providesTags: ["overview"],
        }),
        getOverallProfit: builder.query({
            query: ({ startDate, endDate }) => ({
                url: `/owner/overall-profit?startDate=${startDate}&endDate=${endDate}`,
                method: "GET",
            }),
            providesTags: ["overview"],
        }),
    }),
});

export const {
    useGetOwnerOverviewQuery,
    useGetEarningReportsQuery,
    useGetProductCalculationsQuery,
    useGetProfitCalculationsQuery,
    useGetTonnageQuery,
    useGetOverallProfitQuery
} = ownerOverviewApi;