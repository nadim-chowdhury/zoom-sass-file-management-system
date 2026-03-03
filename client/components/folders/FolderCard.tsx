"use client";

import { useRouter, usePathname } from "next/navigation";
import { FolderIcon, MoreVertical, Trash, Edit } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useDeleteFolderMutation } from "@/services/folderApi";
import { toast } from "sonner";

interface FolderCardProps {
  folder: {
    id: string;
    name: string;
  };
}

export const FolderCard = ({ folder }: FolderCardProps) => {
  const router = useRouter();
  const pathname = usePathname();
  const [deleteFolder] = useDeleteFolderMutation();

  const handleOpen = () => {
    router.push(`${pathname}/${folder.id}`);
  };

  const handleDelete = async (e: React.MouseEvent) => {
    e.stopPropagation();
    try {
      await deleteFolder(folder.id).unwrap();
      toast.success("Folder deleted");
    } catch (err: any) {
      toast.error(err.data?.message || "Failed to delete folder");
    }
  };

  return (
    <Card 
      className="cursor-pointer hover:bg-gray-50 transition-colors group"
      onClick={handleOpen}
    >
      <CardContent className="p-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <FolderIcon className="text-blue-500 fill-blue-500" size={24} />
          <span className="font-medium truncate max-w-[120px]">{folder.name}</span>
        </div>
        <DropdownMenu>
          <DropdownMenuTrigger asChild onClick={(e) => e.stopPropagation()}>
            <button className="p-1 hover:bg-gray-200 rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
              <MoreVertical size={16} />
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem className="text-red-600" onClick={handleDelete}>
              <Trash size={16} className="mr-2" />
              Delete
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </CardContent>
    </Card>
  );
};
