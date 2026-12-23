import {  Request, Response } from "express";
import { UserResponseDTO } from "../types/user.type.js";
import User from "../models/user.model.js";
import { AppError } from "../services/error.service.js";

export const getProfile = async (
  req: Request,
  res: Response,
): Promise<void> => {
    
  const authenticatedUser = req.headers.authorization ? res.locals.user : null;

  if (!authenticatedUser) {
    throw new AppError("User not authenticated", 401);
  }

  const user = await User.findByPk(authenticatedUser.id, {
    attributes: { exclude: ["password"] },
  });

  if (!user) {
    throw new AppError("User not found", 404);
  }

  const userResponse: UserResponseDTO = {
    id: user.id,
    firstName: user.firstName,
    lastName: user.lastName,
    phone: user.phone,
    role: user.role,
    email: user.email,
  };

  res
    .status(200)
    .json({
      success: true,
      message: "User profile fetched successfully",
      data: userResponse,
    });
};
