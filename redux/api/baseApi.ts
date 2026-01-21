import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { RootState } from "../store/store";

const baseUrl = "https://rk-razak.smtsigma.com/api/v1";

export const baseApi = createApi({
  reducerPath: "api",
  baseQuery: fetchBaseQuery({
    baseUrl: baseUrl,
    prepareHeaders: (headers, { getState }) => {
      const state = getState() as RootState;
      const token = state?.auth?.token;

      if (token) {
        headers.set("Authorization", `${token}`);
      }

      return headers;
    },
  }),
  endpoints: () => ({}),
  tagTypes: [
    "productCategory",
    "handlingCharge",
    "photoCategory",
    "notifications",
    "incentives",
    "cartValue",
    "overview",
    "profile",
    "product",
    "branch",
    "banner",
    "access",
    "wallet",
    "order",
    "user",
  ],
});
