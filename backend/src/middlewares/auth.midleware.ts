import { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";

import { JwtPayload } from "../types/global.type.js";
import { AppError } from "../services/error.service.js";
import RevokedToken from "../models/revoked-token.model.js";

const JWT_SECRET = process.env.JWT_SECRET;

if (!JWT_SECRET) {
  throw new Error("JWT_SECRET is not defined in the environment variables.");
}

export const authenticateUser = async(
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
    
  // Check if the Authorization header is present
  const authenticateHeader = req.headers.authorization;

  if (!authenticateHeader || !authenticateHeader.startsWith("Bearer ")) {
    throw new AppError("Authorization header is missing or malformed.", 401);
  }

  const token = authenticateHeader.split(" ")[1];

  if (!token) {
    throw new AppError("Token is missing from the Authorization header.");
  }

   const revokedToken = await RevokedToken.findOne({
    where: { token },
  });

  if (revokedToken) {
    throw new AppError( "Token has been revoked", 401);
  }
  try {
    const decodedToken = jwt.verify(token, JWT_SECRET) as JwtPayload;

    res.locals.user = decodedToken;

    next();
  } catch (error) {
    if (error instanceof jwt.TokenExpiredError) {
      throw new AppError("Token has expired.", 401);
    }

    if (error instanceof jwt.JsonWebTokenError) {
      throw new AppError("Invalid authentication token.", 401);
    }

    throw error;
  }
};