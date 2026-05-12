import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const apiSlice = createApi({
  reducerPath: "api",
  baseQuery: fetchBaseQuery({
    baseUrl: "http://localhost:5001", // 👈 your backend
  }),
  endpoints: (builder) => ({
    getOrders: builder.query<
      { id: number; name: string }[],
      { page: number; limit: number }
    >({
      query: ({ page = 1, limit = 20 }) =>
        `/orders?page=${page}&limit=${limit}`,
      // 👇 cache + refetch behavior (good defaults)
      keepUnusedDataFor: 60,
    }),
  }),
});

export const { useGetOrdersQuery } = apiSlice;