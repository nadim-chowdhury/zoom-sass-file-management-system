import { Router } from "express";
import {
  createFolder,
  getFolderContents,
  getRootFolders,
  renameFolder,
  deleteFolder,
} from "./folder.controller";
import { auth } from "../../middlewares/auth";
import { checkFolderLimits } from "../../middlewares/enforcePackage";

const router = Router();

router.use(auth as any);

router.post("/", checkFolderLimits as any, createFolder as any);
router.get("/", getRootFolders as any);
router.get("/:id/contents", getFolderContents as any);
router.patch("/:id", renameFolder as any);
router.delete("/:id", deleteFolder as any);

export default router;
