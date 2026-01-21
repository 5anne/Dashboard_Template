import { baseApi } from "./baseApi";

export const tripApi = baseApi.injectEndpoints({
    endpoints: (builder) => ({
        getAllTrips: builder.query({
            query: ({ currentPage, startDate, endDate, searchTerm, branchId }) => ({
                url: `/users/S-A-driver-trips?page=${currentPage}&limit=10&searchTerm=${searchTerm}&branchId=${branchId}&startDate=${startDate}&endDate=${endDate}`,
                method: "GET",
            }),
            providesTags: ["overview"],
        }),
        getTripDetails: builder.query({
            query: ({ driverId }) => ({
                url: `/users/S-A-driver-trips/${driverId}`,
                method: "GET",
            }),
            providesTags: ["overview"],
        }),
        getAllTripAchievements: builder.query({
            query: ({ userRole, startDate, endDate, searchTerm }) => ({
                url: `/incentives/rewards/all?userRole=${userRole}&startDate=${startDate}&endDate=${endDate}&searchTerm=${searchTerm}`,
                method: "GET",
            }),
            providesTags: ["overview"],
        }),
    }),
});

export const {
    useGetAllTripsQuery,
    useGetTripDetailsQuery,
    useGetAllTripAchievementsQuery
} = tripApi;