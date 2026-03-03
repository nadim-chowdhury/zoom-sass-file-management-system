import { baseApi } from "./baseApi";

export const folderApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getFolders: builder.query<{ data: any[] }, void>({
      query: () => "/folders",
      providesTags: ["Folder"],
    }),
    getFolderContents: builder.query<{ data: any }, string>({
      query: (id) => `/folders/${id}/contents`,
      providesTags: (result, error, id) => [{ type: "Folder", id }],
    }),
    createFolder: builder.mutation<any, { name: string; parentId?: string }>({
      query: (body) => ({ url: "/folders", method: "POST", body }),
      invalidatesTags: ["Folder"],
    }),
    renameFolder: builder.mutation<any, { id: string; name: string }>({
      query: ({ id, name }) => ({
        url: `/folders/${id}`,
        method: "PATCH",
        body: { name },
      }),
      invalidatesTags: (result, error, { id }) => ["Folder", { type: "Folder", id }],
    }),
    deleteFolder: builder.mutation<any, string>({
      query: (id) => ({ url: `/folders/${id}`, method: "DELETE" }),
      invalidatesTags: ["Folder"],
    }),
  }),
});

export const {
  useGetFoldersQuery,
  useGetFolderContentsQuery,
  useCreateFolderMutation,
  useRenameFolderMutation,
  useDeleteFolderMutation,
} = folderApi;
