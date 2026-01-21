import { baseApi } from "./baseApi";

export const dashboardApi = baseApi.injectEndpoints({
    endpoints: (builder) => ({
        getAdminOverview: builder.query({
            query: ({ startDate, endDate, type, branchId }) => ({
                url: `/order/calculations/branch-day-wise/?startDate=${startDate}&endDate=${endDate}&type=${type}&branchId=${branchId}`,
                method: "GET",
            }),
            providesTags: ["overview"],
        }),
    }),
});

export const {
    useGetAdminOverviewQuery,
} = dashboardApi;