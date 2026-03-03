import { Response, NextFunction } from "express";
import { db } from "../config/database";
import { ApiError } from "../utils/ApiError";
import { asyncHandler } from "../utils/asyncHandler";
import { AuthRequest } from "./auth";
import { cloudinary } from "../config/cloudinary";

export const checkFolderLimits = asyncHandler(
  async (req: AuthRequest, res: Response, next: NextFunction) => {
    const userId = req.user!.id;
    const { parentId } = req.body;

    const sub = await db.userSubscription.findFirst({
      where: { userId, isActive: true },
      include: { package: true },
    });

    if (!sub) throw new ApiError(403, "No active subscription");

    const { maxFolders, maxNestingLevel } = sub.package;

    // Check total folder count
    const totalFolders = await db.folder.count({ where: { userId } });
    if (totalFolders >= maxFolders) {
      throw new ApiError(403, `Folder limit reached (max: ${maxFolders})`);
    }

    // Check nesting level
    if (parentId) {
      const parent = await db.folder.findUnique({ where: { id: parentId } });
      if (!parent) throw new ApiError(404, "Parent folder not found");
      if (parent.nestingLevel >= maxNestingLevel) {
        throw new ApiError(
          403,
          `Max nesting level reached (max: ${maxNestingLevel})`,
        );
      }
      req.body._nestingLevel = parent.nestingLevel + 1;
    } else {
      req.body._nestingLevel = 1;
    }

    next();
  },
);

export const preCheckFileLimits = asyncHandler(
  async (req: AuthRequest, res: Response, next: NextFunction) => {
    const userId = req.user!.id;

    const sub = await db.userSubscription.findFirst({
      where: { userId, isActive: true },
      include: { package: true },
    });

    if (!sub) throw new ApiError(403, "No active subscription");

    // Check total files
    const totalFiles = await db.file.count({ where: { userId } });
    if (totalFiles >= sub.package.totalFileLimit) {
      throw new ApiError(
        403,
        `Total file limit reached (max: ${sub.package.totalFileLimit})`,
      );
    }

    // Pass package to req for post-check
    (req as any)._subscription = sub;
    next();
  },
);

export const checkFileLimits = asyncHandler(
  async (req: AuthRequest, res: Response, next: NextFunction) => {
    const userId = req.user!.id;
    const { folderId } = req.body;
    const file = req.file;

    if (!file) throw new ApiError(400, "No file uploaded");

    const sub = (req as any)._subscription;

    if (!sub) {
      // If preCheck was skipped, try to fetch it now
      const fetchedSub = await db.userSubscription.findFirst({
        where: { userId, isActive: true },
        include: { package: true },
      });
      if (!fetchedSub) {
        if (file.filename) await cloudinary.uploader.destroy(file.filename);
        throw new ApiError(403, "No active subscription");
      }
      (req as any)._subscription = fetchedSub;
    }

    const { allowedFileTypes, maxFileSizeMB, filesPerFolder } =
      (req as any)._subscription.package;

    // Check file type
    const mimeToType: Record<string, string> = {
      "image/": "IMAGE",
      "video/": "VIDEO",
      "audio/": "AUDIO",
      "application/pdf": "PDF",
    };
    const fileType = Object.entries(mimeToType).find(
      ([mime]) => file.mimetype.startsWith(mime) || file.mimetype === mime,
    )?.[1];

    try {
      if (!fileType || !allowedFileTypes.includes(fileType as any)) {
        throw new ApiError(403, `File type not allowed on your plan`);
      }

      // Check size
      const sizeMB = file.size / (1024 * 1024);
      if (sizeMB > maxFileSizeMB) {
        throw new ApiError(403, `File exceeds max size of ${maxFileSizeMB}MB`);
      }

      // Check files per folder
      const folderFileCount = await db.file.count({ where: { folderId } });
      if (folderFileCount >= filesPerFolder) {
        throw new ApiError(
          403,
          `Folder file limit reached (max: ${filesPerFolder})`,
        );
      }

      req.body._fileType = fileType;
      req.body._sizeMB = sizeMB;
      next();
    } catch (error) {
      // Cleanup Cloudinary if checks fail
      if (file.filename) {
        await cloudinary.uploader.destroy(file.filename);
      }
      throw error;
    }
  },
);
