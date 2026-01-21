import { baseApi } from "./baseApi";

export const handlingChargesApi = baseApi.injectEndpoints({
    endpoints: (builder) => ({
        createHandalingCharge: builder.mutation({
            query: (formData) => ({
                url: `/handalingCharge`,
                method: 'POST',
                body: formData
            }),
            invalidatesTags: ["handlingCharge"]
        }),
        getAllHandalingCharges: builder.query({
            query: () => ({
                url: `/handalingCharge`,
                method: 'GET'
            }),
            providesTags: ["handlingCharge"]
        }),
        getHandalingChargeDetails: builder.query({
            query: (branchId) => ({
                url: `/handalingCharge/${branchId}`,
                method: 'GET'
            }),
            providesTags: ["handlingCharge"]
        }),
        updateHandalingCharge: builder.mutation({
            query: ({ id, formData }) => ({
                url: `/handalingCharge/${id}`,
                method: 'PATCH',
                body: formData
            }),
            invalidatesTags: ["handlingCharge"]
        }),
        deleteHandalingCharge: builder.mutation({
            query: (id) => ({
                url: `/handalingCharge/${id}`,
                method: 'DELETE',
            }),
            invalidatesTags: ["handlingCharge"]
        }),
    }),
});

export const {
    useCreateHandalingChargeMutation,
    useGetAllHandalingChargesQuery,
    useGetHandalingChargeDetailsQuery,
    useUpdateHandalingChargeMutation,
    useDeleteHandalingChargeMutation
} = handlingChargesApi;