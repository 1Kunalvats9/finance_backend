import prisma from "../../config/database"
import { UserRole, UserStatus } from "../../generated/prisma"

export class UserRepository {
    async findByEmail(email: string) {
        return await prisma.user.findUnique({
            where: { email },
            select: {
                id: true,
                username: true,
                email: true,
                role: true,
                status: true,
                createdAt: true,
            }
        })
    }

    async findByEmailWithPassword(email: string) {
        return await prisma.user.findUnique({
            where: { email },
            select: {
                id: true,
                username: true,
                email: true,
                password: true,
                role: true,
                status: true,
                createdAt: true,
            }
        })
    }

    async findById(id: string) {
        return await prisma.user.findUnique({
            where: { id },
            select: {
                id: true,
                username: true,
                email: true,
                role: true,
                status: true,
                createdAt: true,
            }
        })
    }

    async create(data: { username: string, email: string, password: string, role: UserRole }) {
        return await prisma.user.create({
            data,
            select: {
                id: true,
                username: true,
                email: true,
                role: true,
                status: true,
                createdAt: true,
            }
        })
    }

    async findAll() {
        return await prisma.user.findMany({
            select: {
                id: true,
                username: true,
                email: true,
                role: true,
                status: true,
                createdAt: true,
            }
        })
    }

    async updateStatus(id: string, status: UserStatus) {
        return await prisma.user.update({
            where: { id },
            data: { status }
        })
    }

    async updateRole(id: string, role: UserRole) {
        return await prisma.user.update({
            where: { id },
            data: { role }
        })
    }
}