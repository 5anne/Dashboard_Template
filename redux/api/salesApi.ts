import { baseApi } from "./baseApi";

export const tripApi = baseApi.injectEndpoints({
    endpoints: (builder) => ({
        getAllAgentPerformance: builder.query({
            query: ({ currentPage, startDate, endDate, searchTerm, branchId }) => ({
                url: `/users/S-A-Sales-Agent-Performance?page=${currentPage}&limit=10&searchTerm=${searchTerm}&branchId=${branchId}&startDate=${startDate}&endDate=${endDate}`,
                method: "GET",
            }),
            providesTags: ["overview"],
        }),
    }),
});

export const {
    useGetAllAgentPerformanceQuery
} = tripApi;