import { Router } from "express";
import {
  getAllPackages,
  updateMySubscription,
  getSubscriptionHistory,
} from "./package.controller";
import { auth } from "../../middlewares/auth";

const router = Router();

router.get("/", getAllPackages);

router.use(auth as any);
router.post("/subscribe", updateMySubscription as any);
router.get("/history", getSubscriptionHistory as any);

export default router;
