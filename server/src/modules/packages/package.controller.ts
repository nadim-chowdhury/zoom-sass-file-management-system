import { Response } from "express";
import { Prisma } from "../../generated/prisma/client";
import { db } from "../../config/database";
import { ApiResponse } from "../../utils/ApiResponse";
import { asyncHandler } from "../../utils/asyncHandler";
import { AuthRequest } from "../../middlewares/auth";
import { ApiError } from "../../utils/ApiError";

export const getAllPackages = asyncHandler(async (req, res) => {
  const packages = await db.subscriptionPackage.findMany({
    where: { isActive: true },
  });
  res.json(new ApiResponse(200, packages, "Packages fetched successfully"));
});

export const updateMySubscription = asyncHandler(
  async (req: AuthRequest, res) => {
    const { packageId } = req.body;
    const userId = req.user!.id;

    const pkg = await db.subscriptionPackage.findUnique({
      where: { id: packageId },
    });

    if (!pkg) throw new ApiError(404, "Package not found");

    const updatedSub = await db.$transaction(async (tx: Prisma.TransactionClient) => {
      // Deactivate current subscription
      await tx.userSubscription.updateMany({
        where: { userId, isActive: true },
        data: { isActive: false, endDate: new Date() },
      });

      // Create new subscription
      return await tx.userSubscription.create({
        data: {
          userId,
          packageId,
          isActive: true,
          startDate: new Date(),
        },
      });
    });

    res.json(
      new ApiResponse(200, updatedSub, "Subscription updated successfully"),
    );
  },
);

export const getSubscriptionHistory = asyncHandler(
  async (req: AuthRequest, res) => {
    const userId = req.user!.id;
    const history = await db.userSubscription.findMany({
      where: { userId },
      include: { package: true },
      orderBy: { createdAt: "desc" },
    });

    res.json(new ApiResponse(200, history, "Subscription history fetched"));
  },
);
