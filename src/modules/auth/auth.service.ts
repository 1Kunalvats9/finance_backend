import { UserRepository } from "../user/user.repository";
import {UserRole} from "@prisma/client"
import jwt from "jsonwebtoken"
import { env } from "../../config/env";
import { ApiError } from "../../utils/ApiError";
import bcrypt from "bcryptjs";

export class AuthService {
    private repository: UserRepository
    constructor(){
        this.repository = new UserRepository
    }
    private generateToken(userId: string, email: string, userRole: UserRole){
        if (!env.JWT_SECRET) {
            throw ApiError.internal("jwt secret not found")
        }
        return jwt.sign({userId, email, userRole}, env.JWT_SECRET, {
            expiresIn: "7d"
        })
     }

    async register(data : {username: string, email: string, password: string, role:UserRole}){
        const existing = await this.repository.findByEmail(data.email)
        if(existing){
            throw ApiError.badRequest("Email already exists")
        }
        
        const hashedPassword = await bcrypt.hash(data.password, 10)
        const createdUser = await this.repository.create({username: data.username, email: data.email, password: hashedPassword, role: data.role})

        const token = this.generateToken(createdUser.id, createdUser.email, createdUser.role)

        return {createdUser, token}
        
    }

    async login(data: {email: string, password: string}){
        const user = await this.repository.findByEmailWithPassword(data.email)

        if(!user){
            throw ApiError.unauthorized("Invalid credentials")
        }

        const comparePassword = await bcrypt.compare(data.password, user.password)
        if(!comparePassword){
            throw ApiError.unauthorized("Invalid credentials")
        }
        const token = this.generateToken(user.id, user.email, user.role)

        return {user, token}
    }

}