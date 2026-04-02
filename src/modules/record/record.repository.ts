import { TransactionType } from "@prisma/client";
import prisma from "../../config/database";
import { Decimal } from "@prisma/client/runtime/client";

export class RecordsRepository {
    async create(data: {amount: number, type: TransactionType, category: string, date: Date, createdById: string, notes ?: string}){
        const record = await prisma.record.create({
            data:data
        })

        return record
    }

    async findAll(filters: {type?: TransactionType, category?: string, from?: Date, to?: Date, page?: number, limit?: number }) {
        const { type, category, from, to, page = 1, limit = 10 } = filters;
        const where: any = {
            isDeleted: false,
        };
        if (type) {
            where.type = type;
        }
        if (category) {
            where.category = category;
        }
        if (from || to) {
            where.date = {};
            if (from) where.date.gte = from;
            if (to) where.date.lte = to;
        }

        const skip = (page - 1) * limit;
        const take = limit;

        const [records, total] = await prisma.$transaction([
            prisma.record.findMany({ where, skip, take }),
            prisma.record.count({ where })
        ])
        return { records, total, page, limit }

        return records;
    }

    async findById(id: string) {
        const record = await prisma.record.findUnique({
            where:{
                id: id, 
                isDeleted: false 
            }
        })


        if(!record){
            return null;
        }

        return record
    }

    async update(id: string, data:{amount?: number, type?: TransactionType, category?: string, notes ?: string}) {
        const updatedRecord = await prisma.record.update({
            where:{
                id:id
            },
            data: data
        })

        return updatedRecord
    }

    async softDelete(id: string){
        const deleted = await prisma.record.update({
            where: {
                id
            },
            data:{
                isDeleted: true
            }
        })

        return deleted 
    }
}