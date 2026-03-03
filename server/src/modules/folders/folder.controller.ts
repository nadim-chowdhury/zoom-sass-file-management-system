import { Response } from "express";
import { db } from "../../config/database";
import { ApiError } from "../../utils/ApiError";
import { ApiResponse } from "../../utils/ApiResponse";
import { asyncHandler } from "../../utils/asyncHandler";
import { AuthRequest } from "../../middlewares/auth";

export const createFolder = asyncHandler(
  async (req: AuthRequest, res: Response) => {
    const { name, parentId, _nestingLevel } = req.body;
    const userId = req.user!.id;

    if (parentId) {
      const parent = await db.folder.findFirst({
        where: { id: parentId, userId },
      });
      if (!parent) throw new ApiError(404, "Parent folder not found");
    }

    const folder = await db.folder.create({
      data: {
        name,
        userId,
        parentId,
        nestingLevel: _nestingLevel,
      },
    });

    res
      .status(201)
      .json(new ApiResponse(201, folder, "Folder created successfully"));
  },
);

export const getFolderContents = asyncHandler(
  async (req: AuthRequest, res: Response) => {
    const id = req.params.id as string;
    const userId = req.user!.id;

    const folder = await db.folder.findFirst({
      where: { id, userId },
      include: {
        children: true,
        files: true,
      },
    });

    if (!folder) throw new ApiError(404, "Folder not found");

    res.json(new ApiResponse(200, folder, "Folder contents fetched"));
  },
);

export const getRootFolders = asyncHandler(
  async (req: AuthRequest, res: Response) => {
    const userId = req.user!.id;

    const folders = await db.folder.findMany({
      where: { userId, parentId: null },
    });

    res.json(new ApiResponse(200, folders, "Root folders fetched"));
  },
);

export const renameFolder = asyncHandler(
  async (req: AuthRequest, res: Response) => {
    const id = req.params.id as string;
    const { name } = req.body;
    const userId = req.user!.id;

    const folder = await db.folder.findFirst({
      where: { id, userId },
    });

    if (!folder) throw new ApiError(404, "Folder not found");

    const updatedFolder = await db.folder.update({
      where: { id },
      data: { name },
    });

    res.json(
      new ApiResponse(200, updatedFolder, "Folder renamed successfully"),
    );
  },
);

export const deleteFolder = asyncHandler(
  async (req: AuthRequest, res: Response) => {
    const id = req.params.id as string;
    const userId = req.user!.id;

    const folder = await db.folder.findFirst({
      where: { id, userId },
    });

    if (!folder) throw new ApiError(404, "Folder not found");

    await db.folder.delete({
      where: { id },
    });

    res.json(new ApiResponse(200, null, "Folder deleted successfully"));
  },
);
