import { UserRole } from "@prisma/client";
import { NextFunction, Request, Response } from "express";
import { ApiError } from "../utils/ApiError";


export const authorise = (roles: UserRole[]) =>{
    return (req: Request, res: Response, next: NextFunction) =>{
        const role = req.user?.role as UserRole;
        if(!role || !roles.includes(role)) {
            return next(ApiError.forbidden("Access Denied"))
        }
        next()
    }
}