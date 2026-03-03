"use client";

import { FileIcon, ImageIcon, Music, Video, FileText, MoreVertical, Trash, Download } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useDeleteFileMutation } from "@/services/fileApi";
import { toast } from "sonner";

interface FileCardProps {
  file: {
    id: string;
    name: string;
    fileType: "IMAGE" | "VIDEO" | "PDF" | "AUDIO";
    url: string;
    sizeMB: number;
  };
}

export const FileCard = ({ file }: FileCardProps) => {
  const [deleteFile] = useDeleteFileMutation();

  const getIcon = () => {
    switch (file.fileType) {
      case "IMAGE": return <ImageIcon className="text-pink-500" size={24} />;
      case "VIDEO": return <Video className="text-purple-500" size={24} />;
      case "AUDIO": return <Music className="text-yellow-500" size={24} />;
      case "PDF": return <FileText className="text-red-500" size={24} />;
      default: return <FileIcon className="text-gray-500" size={24} />;
    }
  };

  const handleDelete = async (e: React.MouseEvent) => {
    e.stopPropagation();
    try {
      await deleteFile(file.id).unwrap();
      toast.success("File deleted");
    } catch (err: any) {
      toast.error(err.data?.message || "Failed to delete file");
    }
  };

  const handleDownload = () => {
    window.open(file.url, "_blank");
  };

  return (
    <Card className="group hover:bg-gray-50 transition-colors">
      <CardContent className="p-4">
        <div className="flex items-center justify-between mb-3">
          {getIcon()}
          <DropdownMenu>
            <DropdownMenuTrigger asChild onClick={(e) => e.stopPropagation()}>
              <button className="p-1 hover:bg-gray-200 rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
                <MoreVertical size={16} />
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={handleDownload}>
                <Download size={16} className="mr-2" />
                Download
              </DropdownMenuItem>
              <DropdownMenuItem className="text-red-600" onClick={handleDelete}>
                <Trash size={16} className="mr-2" />
                Delete
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
        <div className="space-y-1">
          <p className="font-medium truncate text-sm" title={file.name}>{file.name}</p>
          <p className="text-[10px] text-gray-500 uppercase">{file.sizeMB.toFixed(2)} MB • {file.fileType}</p>
        </div>
      </CardContent>
    </Card>
  );
};
