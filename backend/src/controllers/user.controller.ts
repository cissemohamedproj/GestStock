import { Response } from "express";
import { ApiResponse } from "../types/global.type.js";
import { UserResponseDTO } from "../types/user.type.js";
import User from "../models/user.model.js";
import { AppError } from "../services/error.service.js";





export const getProfile = async ( res:Response<ApiResponse<UserResponseDTO>>): Promise<void> => {

        const athenticatedUser = res.locals.user;

        if(!athenticatedUser){
           throw new AppError("User not authenticated", 401);
        }

        const userId = athenticatedUser.id;

        const user = await User.findByPk(userId,{
            attributes: ["id", "firstName", "lastName", "phone", "role", "email"]
        });

        if(!user){
           throw new AppError("User not found", 404);
        }

        const userResponse: UserResponseDTO = {
            id: user.id,
            firstName: user.firstName,
            lastName: user.lastName,
            phone: user.phone,
            role: user.role,
            email: user.email
        };

        res.status(200).json({message: "User profile fetched successfully", data: userResponse});

   
}