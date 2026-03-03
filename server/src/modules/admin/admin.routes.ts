import { Router } from "express";
import {
  createPackage,
  updatePackage,
  deletePackage,
  getStats,
} from "./admin.controller";
import { auth, authorize } from "../../middlewares/auth";

const router = Router();

router.use(auth as any, authorize("ADMIN") as any);

router.get("/stats", getStats);
router.post("/packages", createPackage);
router.patch("/packages/:id", updatePackage);
router.delete("/packages/:id", deletePackage);

export default router;
