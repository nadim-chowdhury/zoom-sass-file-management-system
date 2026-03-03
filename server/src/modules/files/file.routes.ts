import { Router } from "express";
import multer from "multer";
import { storage } from "../../config/cloudinary";
import { uploadFile, renameFile, deleteFile, getFileDetails } from "./file.controller";
import { auth } from "../../middlewares/auth";
import { checkFileLimits, preCheckFileLimits } from "../../middlewares/enforcePackage";
import { uploadLimiter } from "../../middlewares/rateLimiter";

const upload = multer({ storage });
const router = Router();

router.use(auth as any);

router.post(
  "/upload",
  uploadLimiter,
  preCheckFileLimits as any,
  upload.single("file"),
  checkFileLimits as any,
  uploadFile as any
);

router.get("/:id", getFileDetails as any);
router.patch("/:id", renameFile as any);
router.delete("/:id", deleteFile as any);

export default router;
