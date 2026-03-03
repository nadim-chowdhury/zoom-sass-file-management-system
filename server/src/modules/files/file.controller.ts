import { Response } from "express";
import { db } from "../../config/database";
import { ApiError } from "../../utils/ApiError";
import { ApiResponse } from "../../utils/ApiResponse";
import { asyncHandler } from "../../utils/asyncHandler";
import { AuthRequest } from "../../middlewares/auth";
import { cloudinary } from "../../config/cloudinary";

export const uploadFile = asyncHandler(async (req: AuthRequest, res: Response) => {
  const file = req.file;
  const { folderId, _fileType, _sizeMB } = req.body;
  const userId = req.user!.id;

  if (!file) throw new ApiError(400, "No file uploaded");

  // Verify folder ownership
  const folder = await db.folder.findFirst({
    where: { id: folderId, userId },
  });
  if (!folder) {
    // Optional: Delete from cloudinary if folder check fails
    if (file.filename) await cloudinary.uploader.destroy(file.filename);
    throw new ApiError(404, "Target folder not found or access denied");
  }

  const newFile = await db.file.create({
    data: {
      name: file.originalname,
      originalName: file.originalname,
      mimeType: file.mimetype,
      fileType: _fileType,
      sizeMB: _sizeMB,
      url: file.path,
      publicId: file.filename, // Cloudinary uses filename as publicId in multer-storage-cloudinary
      folderId,
      userId,
    },
  });

  res.status(201).json(new ApiResponse(201, newFile, "File uploaded successfully"));
});

export const renameFile = asyncHandler(async (req: AuthRequest, res: Response) => {
  const id = req.params.id as string;
  const { name } = req.body;
  const userId = req.user!.id;

  const file = await db.file.findFirst({
    where: { id, userId },
  });

  if (!file) throw new ApiError(404, "File not found");

  const updatedFile = await db.file.update({
    where: { id },
    data: { name },
  });

  res.json(new ApiResponse(200, updatedFile, "File renamed successfully"));
});

export const deleteFile = asyncHandler(async (req: AuthRequest, res: Response) => {
  const id = req.params.id as string;
  const userId = req.user!.id;

  const file = await db.file.findFirst({
    where: { id, userId },
  });

  if (!file) throw new ApiError(404, "File not found");

  // Delete from Cloudinary
  if (file.publicId) {
    await cloudinary.uploader.destroy(file.publicId);
  }

  await db.file.delete({
    where: { id },
  });

  res.json(new ApiResponse(200, null, "File deleted successfully"));
});

export const getFileDetails = asyncHandler(async (req: AuthRequest, res: Response) => {
  const id = req.params.id as string;
  const userId = req.user!.id;

  const file = await db.file.findFirst({
    where: { id, userId },
  });

  if (!file) throw new ApiError(404, "File not found");

  res.json(new ApiResponse(200, file, "File details fetched"));
});
