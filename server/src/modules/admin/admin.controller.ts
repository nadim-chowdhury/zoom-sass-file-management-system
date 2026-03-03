import { Response } from "express";
import { db } from "../../config/database";
import { ApiResponse } from "../../utils/ApiResponse";
import { asyncHandler } from "../../utils/asyncHandler";
import { ApiError } from "../../utils/ApiError";

export const createPackage = asyncHandler(async (req, res) => {
  const data = req.body;
  const pkg = await db.subscriptionPackage.create({ data });
  res
    .status(201)
    .json(new ApiResponse(201, pkg, "Package created successfully"));
});

export const updatePackage = asyncHandler(async (req, res) => {
  const id = req.params.id as string;
  const data = req.body;

  const pkg = await db.subscriptionPackage.findUnique({ where: { id } });
  if (!pkg) throw new ApiError(404, "Package not found");

  const updatedPkg = await db.subscriptionPackage.update({
    where: { id },
    data,
  });

  res.json(new ApiResponse(200, updatedPkg, "Package updated successfully"));
});

export const deletePackage = asyncHandler(async (req, res) => {
  const id = req.params.id as string;

  const pkg = await db.subscriptionPackage.findUnique({ where: { id } });
  if (!pkg) throw new ApiError(404, "Package not found");

  // Soft delete
  await db.subscriptionPackage.update({
    where: { id },
    data: { isActive: false },
  });

  res.json(new ApiResponse(200, null, "Package deleted successfully"));
});

export const getStats = asyncHandler(async (req, res) => {
  const [userCount, folderCount, fileCount] = await Promise.all([
    db.user.count({ where: { role: "USER" } }),
    db.folder.count(),
    db.file.count(),
  ]);

  res.json(
    new ApiResponse(
      200,
      {
        users: userCount,
        folders: folderCount,
        files: fileCount,
      },
      "Stats fetched",
    ),
  );
});
