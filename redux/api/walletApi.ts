import { baseApi } from "./baseApi";

export const walletApi = baseApi.injectEndpoints({
    endpoints: (builder) => ({
        getAllTransactions: builder.query({
            query: ({ currentPage, branchId }) => ({
                url: `/wallet/S-Admin-wallet-transaction?page=${currentPage}&limit=10&branchId=${branchId}`,
                method: 'GET'
            }),
            providesTags: ["wallet"]
        }),
        getTotalWalletUsages: builder.query({
            query: () => ({
                url: `/wallet/total-wallet-usages`,
                method: 'GET'
            }),
            providesTags: ["wallet"]
        }),
        getSpin: builder.query({
            query: ({ branchId }) => ({
                url: `/spin/${branchId}`,
                method: 'GET'
            }),
            providesTags: ["wallet"]
        }),
        createSpin: builder.mutation({
            query: ({ body }) => ({
                url: `/spin`,
                method: 'POST',
                body: body
            }),
            invalidatesTags: ["wallet"]
        }),
    }),
});

export const {
    useGetAllTransactionsQuery,
    useGetTotalWalletUsagesQuery,
    useGetSpinQuery,
    useCreateSpinMutation
} = walletApi;