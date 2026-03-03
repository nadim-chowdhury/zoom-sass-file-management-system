import { baseApi } from "./baseApi";

export const packageApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getPackages: builder.query<{ data: any[] }, void>({
      query: () => "/packages",
      providesTags: ["Package"],
    }),
    updateSubscription: builder.mutation<any, { packageId: string }>({
      query: (body) => ({
        url: "/packages/subscribe",
        method: "POST",
        body,
      }),
      invalidatesTags: ["User", "Subscription"],
    }),
    getSubscriptionHistory: builder.query<{ data: any[] }, void>({
      query: () => "/packages/history",
      providesTags: ["Subscription"],
    }),
    // Admin routes
    createPackage: builder.mutation<any, any>({
      query: (body) => ({ url: "/admin/packages", method: "POST", body }),
      invalidatesTags: ["Package"],
    }),
    updatePackage: builder.mutation<any, { id: string; body: any }>({
      query: ({ id, body }) => ({
        url: `/admin/packages/${id}`,
        method: "PATCH",
        body,
      }),
      invalidatesTags: ["Package"],
    }),
    deletePackage: builder.mutation<any, string>({
      query: (id) => ({ url: `/admin/packages/${id}`, method: "DELETE" }),
      invalidatesTags: ["Package"],
    }),
    getAdminStats: builder.query<{ data: any }, void>({
      query: () => "/admin/stats",
    }),
  }),
});

export const {
  useGetPackagesQuery,
  useUpdateSubscriptionMutation,
  useGetSubscriptionHistoryQuery,
  useCreatePackageMutation,
  useUpdatePackageMutation,
  useDeletePackageMutation,
  useGetAdminStatsQuery,
} = packageApi;
