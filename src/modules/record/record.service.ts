import { TransactionType } from "@prisma/client";
import { RecordsRepository } from "./record.repository";
import { ApiError } from "../../utils/ApiError";
import { Decimal } from "@prisma/client/runtime/client";


export class RecordService {
    private recordRepository: RecordsRepository

    constructor(){
        this.recordRepository = new RecordsRepository()
    }

    async createRecord(data:{amount: number, type: TransactionType, category: string, date: Date, createdById: string, notes ?: string}){
        const record = await this.recordRepository.create(data)
        return record
    }

    async getAllRecords(filters:{type?: TransactionType, category?: string, from?: Date, to?: Date, page?: number, limit?: number }){
        const records = await this.recordRepository.findAll(filters)
        return records 
    }

    async getRecordById(id: string){
        const record = await this.recordRepository.findById(id);
        if(!record){
            throw ApiError.notFound("Record not found")
        }

        return record
    }

    async updateRecord(id: string, data:{amount?: number, type?: TransactionType, category?: string, notes ?: string}){
        const existing = await this.recordRepository.findById(id)
        if (!existing) throw ApiError.notFound("Record not found")
        const updatedRecord = await this.recordRepository.update(id, data);

        return updatedRecord
    }

    async deleteRecord(id: string){
        const existing = await this.recordRepository.findById(id)
        if (!existing) throw ApiError.notFound("Record not found")
        const deleted = await this.recordRepository.softDelete(id)

        return deleted
    }
}