import jwt from "jsonwebtoken";

import { JwtPayload } from "../types/global.type.js";


const JWT_SECRET = process.env.JWT_SECRET;
// const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN ;

if(!JWT_SECRET) {
    throw new Error("JWT_SECRET is not defined in the environment variables.");
}

export const generateToken = (user: JwtPayload): string =>{
try{
       return jwt.sign({
            id: user.id,
            email: user.email
        }, JWT_SECRET, {expiresIn: "1d"});
    }  catch (error) {
        throw new Error("Error generating JWT token");
    }
}


const verifyToken = (token: string): JwtPayload => {
    try{
        return jwt.verify(token, JWT_SECRET) as JwtPayload;
    } catch (error) {
        throw new Error("Invalid or expired token");
    }
}


