import { Response } from "express";
import bcrypt from "bcryptjs";
import jwt, { SignOptions } from "jsonwebtoken";
import crypto from "crypto";
import { Prisma, PackageTier } from "../../generated/prisma/client";
import { db } from "../../config/database";
import { env } from "../../config/env";
import { ApiError } from "../../utils/ApiError";
import { ApiResponse } from "../../utils/ApiResponse";
import { asyncHandler } from "../../utils/asyncHandler";

export const register = asyncHandler(async (req, res) => {
  const { name, email, password } = req.body;

  const existingUser = await db.user.findUnique({ where: { email } });
  if (existingUser) {
    throw new ApiError(400, "User with this email already exists");
  }

  const hashedPassword = await bcrypt.hash(password, 12);
  const verifyToken = crypto.randomBytes(32).toString("hex");

  const user = await db.$transaction(async (tx: Prisma.TransactionClient) => {
    const newUser = await tx.user.create({
      data: {
        name,
        email,
        password: hashedPassword,
        emailVerifyToken: verifyToken,
      },
    });

    // Assign FREE package by default if it exists
    const freePackage = await tx.subscriptionPackage.findUnique({
      where: { name: PackageTier.FREE },
    });

    if (freePackage) {
      await tx.userSubscription.create({
        data: {
          userId: newUser.id,
          packageId: freePackage.id,
          isActive: true,
        },
      });
    }

    return newUser;
  });

  // In a real app, send email here with verifyToken
  console.log(`Verification Token for ${email}: ${verifyToken}`);

  res
    .status(201)
    .json(
      new ApiResponse(201, { userId: user.id }, "User registered successfully. Please verify your email."),
    );
});

export const verifyEmail = asyncHandler(async (req, res) => {
  const { token } = req.body;

  const user = await db.user.findFirst({
    where: { emailVerifyToken: token },
  });

  if (!user) throw new ApiError(400, "Invalid or expired verification token");

  await db.user.update({
    where: { id: user.id },
    data: {
      isEmailVerified: true,
      emailVerifyToken: null,
    },
  });

  res.json(new ApiResponse(200, null, "Email verified successfully"));
});

export const forgotPassword = asyncHandler(async (req, res) => {
  const { email } = req.body;

  const user = await db.user.findUnique({ where: { email } });
  if (!user) throw new ApiError(404, "User not found");

  const resetToken = crypto.randomBytes(32).toString("hex");
  const resetExpiry = new Date(Date.now() + 3600000); // 1 hour

  await db.user.update({
    where: { id: user.id },
    data: {
      passwordResetToken: resetToken,
      passwordResetExpiry: resetExpiry,
    },
  });

  // In a real app, send email here with resetToken
  console.log(`Password Reset Token for ${email}: ${resetToken}`);

  res.json(new ApiResponse(200, null, "Password reset link sent to email"));
});

export const resetPassword = asyncHandler(async (req, res) => {
  const { token, password } = req.body;

  const user = await db.user.findFirst({
    where: {
      passwordResetToken: token,
      passwordResetExpiry: { gt: new Date() },
    },
  });

  if (!user) throw new ApiError(400, "Invalid or expired reset token");

  const hashedPassword = await bcrypt.hash(password, 12);

  await db.user.update({
    where: { id: user.id },
    data: {
      password: hashedPassword,
      passwordResetToken: null,
      passwordResetExpiry: null,
    },
  });

  res.json(new ApiResponse(200, null, "Password reset successful"));
});

export const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  const user = await db.user.findUnique({
    where: { email },
    include: {
      subscriptions: {
        where: { isActive: true },
        include: { package: true },
        take: 1,
      },
    },
  });

  if (!user || !(await bcrypt.compare(password, user.password))) {
    throw new ApiError(401, "Invalid email or password");
  }

  const activeSub = user.subscriptions[0];

  const signOptions: SignOptions = {
    expiresIn: env.JWT_EXPIRES_IN as any,
  };

  const token = jwt.sign(
    { id: user.id, email: user.email, role: user.role },
    env.JWT_SECRET,
    signOptions,
  );

  res.json(
    new ApiResponse(
      200,
      {
        token,
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
          role: user.role,
          subscription: activeSub?.package.name,
        },
      },
      "Login successful",
    ),
  );
});

export const getMe = asyncHandler(async (req: any, res) => {
  const user = await db.user.findUnique({
    where: { id: req.user.id },
    select: {
      id: true,
      name: true,
      email: true,
      role: true,
      subscriptions: {
        where: { isActive: true },
        include: { package: true },
        take: 1,
      },
    },
  });

  if (!user) throw new ApiError(404, "User not found");

  res.json(new ApiResponse(200, user, "User profile fetched"));
});
