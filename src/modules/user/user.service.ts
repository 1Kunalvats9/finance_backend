import { UserRole, UserStatus } from "@prisma/client";
import { ApiError } from "../../utils/ApiError";
import { UserRepository } from "./user.repository";


export class UserService {
    private repository: UserRepository
    constructor(){
        this.repository = new UserRepository()
        
    }

    async getAllUsers(){
        const users = await this.repository.findAll();
        return users
    }

    async getUserById(id: string){
        const user = await this.repository.findById(id)
        if(!user){
            throw ApiError.notFound("User not found")
        }

        return user
    }

    async getUserByEmail(email: string){
        const user = await this.repository.findByEmail(email)
        if(!user){
            throw ApiError.notFound("User not found")
        }

        return user
    }

    async updateUserStatus(id: string, status: UserStatus){
        const user = await this.repository.findById(id);
        if(!user){
            throw ApiError.notFound("User not found")
        }

        const updatedUser = await this.repository.updateStatus(id, status);
        return updatedUser
    }

    async updateUserRole(id: string, role: UserRole){
        const user = await this.repository.findById(id)
        if(!user){
            throw ApiError.notFound("User not found")
        }

        const updatedUser = await this.repository.updateRole(id, role);

        return updatedUser
    }
}