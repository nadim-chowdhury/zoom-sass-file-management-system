import { Request, Response, NextFunction } from "express";
import { ApiError } from "../utils/ApiError";
import { Prisma } from "../generated/prisma/client";

export const errorHandler = (
  err: Error,
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  if (err instanceof ApiError) {
    return res
      .status(err.statusCode)
      .json({ success: false, message: err.message });
  }

  // Prisma unique constraint
  if (
    err instanceof Prisma.PrismaClientKnownRequestError &&
    err.code === "P2002"
  ) {
    return res
      .status(409)
      .json({ success: false, message: "Resource already exists" });
  }

  console.error(err);
  res.status(500).json({ success: false, message: "Internal Server Error" });
};
