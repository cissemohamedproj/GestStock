import { Request, Response } from "express";
import { AppError } from "../services/error.service.js";
import { JwtPayload } from "../types/global.type.js";



export const loggedUser= (req:Request,res:Response): JwtPayload =>{
     const authenticatedUser =   res.locals.user;

  if (!authenticatedUser) {
    throw new AppError("User not authenticated", 401);
  }

  return authenticatedUser
}