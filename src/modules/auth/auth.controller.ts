import {z} from "zod"
import { AuthService } from "./auth.service"
import { Request, Response, NextFunction } from "express"
import { ApiError } from "../../utils/ApiError"
import { ApiResponse } from "../../utils/ApiResponse"

const registerSchema = z.object({
    username: z.string().min(2),
    email: z.string().email(),
    password: z.string().min(6),
    role: z.enum(['VIEWER', 'ANALYST', 'ADMIN']).optional()
})

const loginSchema = z.object({
    email: z.string().email(),
    password: z.string().min(6) 
})

export class AuthController{
    private authService: AuthService
    constructor(){
        this.authService = new AuthService()
        this.register = this.register.bind(this)
        this.login = this.login.bind(this)
    }

    async register(req: Request, res: Response, next: NextFunction) {
        try{
            const checkSchema = registerSchema.safeParse(req.body)

            if(!checkSchema.success){
                throw ApiError.badRequest("Validation failed")
            }

            const data = await this.authService.register(req.body)

            return res.status(200).json(new ApiResponse(200, "User Registered Succesfully", data))
        } catch(err){
            next(err)
        }
    }

    async login(req: Request, res: Response, next: NextFunction) {
         try{
            const checkSchema = loginSchema.safeParse(req.body)

            if(!checkSchema.success){
                throw ApiError.badRequest("Validation failed")
            }

            const data = await this.authService.login(req.body)

            return res.status(200).json(new ApiResponse(200, "User logged in succesfully Succesfully", data))
        } catch(err){
            next(err)
        }
    }
}