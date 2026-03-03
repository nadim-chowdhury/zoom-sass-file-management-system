import { baseApi } from "./baseApi";

export const fileApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    uploadFile: builder.mutation<any, FormData>({
      query: (body) => ({
        url: "/files/upload",
        method: "POST",
        body,
      }),
      invalidatesTags: ["File", "Folder"],
    }),
    renameFile: builder.mutation<any, { id: string; name: string }>({
      query: ({ id, name }) => ({
        url: `/files/${id}`,
        method: "PATCH",
        body: { name },
      }),
      invalidatesTags: ["File", "Folder"],
    }),
    deleteFile: builder.mutation<any, string>({
      query: (id) => ({ url: `/files/${id}`, method: "DELETE" }),
      invalidatesTags: ["File", "Folder"],
    }),
    getFileDetails: builder.query<{ data: any }, string>({
      query: (id) => `/files/${id}`,
      providesTags: (result, error, id) => [{ type: "File", id }],
    }),
  }),
});

export const {
  useUploadFileMutation,
  useRenameFileMutation,
  useDeleteFileMutation,
  useGetFileDetailsQuery,
} = fileApi;
