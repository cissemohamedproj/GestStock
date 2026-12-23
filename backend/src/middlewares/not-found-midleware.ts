import { Request, Response, NextFunction } from "express";
import { AppError } from "../services/error.service.js";

export const notFoundMiddleware = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  next(new AppError(
    `Route ${req.method} ${req.originalUrl} introuvable`,
    404
  ));
};