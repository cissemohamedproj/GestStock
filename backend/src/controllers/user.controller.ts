import { Request, Response } from "express";
import bcrypt from "bcrypt";


import User from "../models/user.model.js"
import { CreateUserDTO, UserLoginDTO, UserResponseDTO } from "../types/user.type.js";
import { ApiResponse } from "../types/global.type.js";
import { generateToken } from "../services/jwt.service.js";

// Register User
export const registerUser = async (req: Request<{}, {}, CreateUserDTO>, res: Response<ApiResponse<UserResponseDTO>>) : Promise<void>=>{
    try{
        const {firstName, lastName, phone, email, password} = req.body;
        

        const existingUser = await User.findOne({where: {email}});
        if(existingUser){
            res.status(400).json({message: "User already exists with this email"});
            return;
        }

        const hashedPassword = await bcrypt.hash(password, 12);


        const user = await User.create({firstName, lastName, phone, email, password: hashedPassword});

        const userResponse: UserResponseDTO = {
            id: user.id,
            firstName: user.firstName,
            lastName: user.lastName,
            phone: user.phone,
            email: user.email
        };
        
     res.status(201).json({message: "User created successfully", data: userResponse});
    } catch (error: any) {
        res.status(500).json({ message: "Error creating user", error });
    }

} 


const UserLogin = async (req: Request<{}, {}, UserLoginDTO>, res: Response<ApiResponse<UserLoginDTO, { accessToken: string }>>): Promise<void> => {
    try{
        const {email, password} = req.body;
        
        const user = await User.findOne({where: {email}});

        if(!user){
            res.status(400).json({message: "Invalid email or password"});
            return;
        }

        const isPasswordValid = await bcrypt.compare(password, user.password);

        if(!isPasswordValid){
            res.status(400).json({message: "Invalid email or password"});
            return;
        }

        const token = generateToken(
            {
                id: user.id,
                email: user.email,
            },

        )

        const userResponse: UserLoginDTO = {
            id: user.id,
            email: user.email,
            password: user.password
        };
       

        res.status(200).json({message: "User logged in successfully", data: userResponse, accessToken: token});




    } catch (error) {
        res.status(500).json({ message: "Error logging in user", error });
    }
}
