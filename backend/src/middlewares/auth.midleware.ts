import { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";


import { JwtPayload } from "../types/global.type.js";



const JWT_SECRET = process.env.JWT_SECRET;

if(!JWT_SECRET) {
    throw new Error("JWT_SECRET is not defined in the environment variables.");
}


export const authenticateUser = (req: Request, res: Response, next: NextFunction): void =>{


    // Check if the Authorization header is present
    const authenticateHeader = req.headers.authorization;

    if(!authenticateHeader || !authenticateHeader.startsWith("Bearer ")){
        res.status(401).json({message: "You are not authorized to access this resource."});
        return;
    }

    try{

        const token = authenticateHeader.split(" ")[1];

        if(!token){
            res.status(401).json({message: "You are not authorized to access this resource."});
            return;
        }

        // Verify the token
        const decodedToken = jwt.verify(token, JWT_SECRET) as JwtPayload;

        // Attach the decoded token to the request object for further use
        res.locals.user = decodedToken;

        next();

    }catch(error: string | any){
        res.status(401).json({message: "You are not authorized to access this resource.", error});
    }
}