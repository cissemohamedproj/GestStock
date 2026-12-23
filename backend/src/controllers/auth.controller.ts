import { Request, Response } from "express";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

import User from "../models/user.model.js";
import {
  CreateUserDTO,
  UserLoginDTO,
  UserResponseDTO,
} from "../types/user.type.js";
import { ApiResponse } from "../types/global.type.js";
import { generateToken } from "../services/jwt.service.js";
import { AppError } from "../services/error.service.js";
import RevokedToken from "../models/revoked-token.model.js";

// Register User
export const registerUser = async (
  req: Request<{}, {}, CreateUserDTO>,
  res: Response<ApiResponse<UserResponseDTO>>,
): Promise<void> => {
  const { firstName, lastName, phone, role, email, password } = req.body;

  const existingUser = await User.findOne({ where: { email } });
  if (existingUser) {
    throw new AppError("Email already in use", 400);
  }

  const hashedPassword = await bcrypt.hash(password, 12);

  const user = await User.create({
    firstName,
    lastName,
    phone,
    role: role || "user",
    email,
    password: hashedPassword,
  });

  const userResponse: UserResponseDTO = {
    id: user.id,
    firstName: user.firstName,
    lastName: user.lastName,
    phone: user.phone,
    role: user.role,
    email: user.email,
  };

  res
    .status(201)
    .json({success: true, message: "User created successfully", data: userResponse });
};




// User Login

export const userLogin = async (
  req: Request<{}, {}, UserLoginDTO>,
  res: Response<ApiResponse<UserLoginDTO, string>>,
): Promise<void> => {
  const { email, password } = req.body;

  const user = await User.findOne({ where: { email } });

  if (!user) {
    throw new AppError("Invalid email or password", 400);
  }

  const isPasswordValid = await bcrypt.compare(password, user.password);

  if (!isPasswordValid) {
    throw new AppError("Invalid email or password", 400);
  }

  const token = generateToken({
    id: user.id,
    email: user.email,
    role: user.role,
  });

  const userResponse: UserLoginDTO = {
    id: user.id,
    role: user.role,
    email: user.email,
    password: user.password,
  };

  res
    .status(200)
    .json({
      success: true,
      message: "User logged in successfully",
      data: userResponse,
      accessToken: token,
    });
};




// Logout
export const logoutUser = async (req: Request, res: Response) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    throw new AppError( "Authentication token missing", 401);
  }

  const token: string = authHeader.split(" ")[1];
  
  
  
  const decoded = jwt.decode(token) as jwt.JwtPayload | null;

  if (!decoded || !decoded.exp) {
    throw new AppError( "Invalid token");
  }

  const expiresAt = new Date(decoded.exp * 1000);

  await RevokedToken.create({
    token,
    expiresAt,
  });


  res.status(200).json({
    success: true,
    message: "Logout successful",
  });
};



