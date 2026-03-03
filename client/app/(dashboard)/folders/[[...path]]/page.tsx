"use client";

import { useParams, useRouter } from "next/navigation";
import { useGetFolderContentsQuery, useGetFoldersQuery } from "@/services/folderApi";
import { FolderCard } from "@/components/folders/FolderCard";
import { FileCard } from "@/components/files/FileCard";
import { CreateFolderModal } from "@/components/folders/CreateFolderModal";
import { FileUpload } from "@/components/files/FileUpload";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Loader2 } from "lucide-react";

export default function FolderPage() {
  const params = useParams();
  const router = useRouter();
  const path = params.path as string[];
  const folderId = path ? path[path.length - 1] : null;

  const { data: rootData, isLoading: isRootLoading } = useGetFoldersQuery(undefined, {
    skip: !!folderId,
  });
  const { data: folderData, isLoading: isFolderLoading } = useGetFolderContentsQuery(folderId!, {
    skip: !folderId,
  });

  const isLoading = folderId ? isFolderLoading : isRootLoading;
  const folders = folderId ? folderData?.data.children : rootData?.data;
  const files = folderId ? folderData?.data.files : [];
  const currentFolderName = folderId ? folderData?.data.name : "My Drive";

  if (isLoading) {
    return (
      <div className="flex h-64 items-center justify-center">
        <Loader2 className="animate-spin text-blue-600" size={40} />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          {folderId && (
            <Button variant="ghost" size="icon" onClick={() => router.back()}>
              <ArrowLeft size={20} />
            </Button>
          )}
          <h1 className="text-2xl font-bold">{currentFolderName}</h1>
        </div>
        <div className="flex items-center gap-3">
          <CreateFolderModal parentId={folderId || undefined} />
          {folderId && <FileUpload folderId={folderId} />}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
        {folders?.map((folder: any) => (
          <FolderCard key={folder.id} folder={folder} />
        ))}
      </div>

      {files && files.length > 0 && (
        <>
          <h2 className="text-xl font-semibold mt-8">Files</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            {files.map((file: any) => (
              <FileCard key={file.id} file={file} />
            ))}
          </div>
        </>
      )}

      {(!folders || folders.length === 0) && (!files || files.length === 0) && (
        <div className="text-center py-20 text-gray-500 border-2 border-dashed rounded-lg">
          No items found in this folder.
        </div>
      )}
    </div>
  );
}
