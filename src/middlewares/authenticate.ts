import { NextFunction, Request, Response } from "express"
import { ApiError } from "../utils/ApiError";
import jwt from "jsonwebtoken"
import { env } from "../config/env";
import { UserRole } from "@prisma/client";



export const authenticate = (req: Request, res: Response, next: NextFunction) => {
    try{
        const headers = req.headers.authorization;
        console.log(headers)
        if(!headers){
            throw ApiError.unauthorized("No token provided")
        }

        const token = headers.split(" ")[1]

        if (!token) {
            throw ApiError.unauthorized("No token provided");
        }

        const decoded = jwt.verify(token, env.JWT_SECRET!);
        
        if (typeof decoded === 'string') {
            throw ApiError.unauthorized("Invalid token payload");
        }

        req.user = {id: decoded.id, email: decoded.email, role: decoded.role || (decoded as any).userRole } as { id: string; email: string; role: UserRole; };
        next();

    }catch(err){
        if (err instanceof ApiError) {
            next(err)
        } else {
            next(ApiError.unauthorized("Invalid or expired token"))
        }
    }

}