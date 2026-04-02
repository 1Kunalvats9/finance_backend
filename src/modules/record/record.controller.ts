import { Request, Response, NextFunction } from "express";
import { z } from "zod";
import { RecordService } from "./record.service";
import { ApiResponse } from "../../utils/ApiResponse";
import { ApiError } from "../../utils/ApiError";

const createRecordSchema = z.object({
  amount: z.number().positive(),
  type: z.enum(["INCOME", "EXPENSE"]),
  category: z.string().min(1),
  date: z.string().datetime(),
  notes: z.string().optional(),
});

const updateRecordSchema = createRecordSchema.partial();

const filterSchema = z.object({
  type: z.enum(["INCOME", "EXPENSE"]).optional(),
  category: z.string().optional(),
  from: z.string().datetime().optional(),
  to: z.string().datetime().optional(),
  page: z.coerce.number().default(1),
  limit: z.coerce.number().default(10),
});

export class RecordController {
  private recordServices: RecordService;

  constructor() {
    this.recordServices = new RecordService();
    this.createRecord = this.createRecord.bind(this)
    this.deleteRecord = this.deleteRecord.bind(this)
    this.getAllRecords = this.getAllRecords.bind(this)
    this.getRecordById = this.getRecordById.bind(this)
    this.updateRecord = this.updateRecord.bind(this)
  }

  async createRecord(req: Request, res: Response, next: NextFunction) {
    try {
      const parsed = createRecordSchema.safeParse(req.body);
      if (!parsed.success) {
        throw new ApiError(400, "Validation failed")
      }

      const createdById = req.user!.id as string;
      const record = await this.recordServices.createRecord(
        {
          ...parsed.data,
          date: new Date(parsed.data.date),
          createdById,
        }
      );

      return res.status(201).json(new ApiResponse(201, "Record created", record));
    } catch (error) {
      next(error);
    }
  }

  async getAllRecords(req: Request, res: Response, next: NextFunction) {
    try {
      const parsed = filterSchema.safeParse(req.query);
      if (!parsed.success) {
        throw ApiError.badRequest("Invalid query params");
      }

      const filters = {
        ...parsed.data,
        from: parsed.data.from ? new Date(parsed.data.from) : undefined,
        to: parsed.data.to ? new Date(parsed.data.to) : undefined,
      };

      const records = await this.recordServices.getAllRecords(filters);

      return res.status(200).json(new ApiResponse(200, "Records fetched", records));
    } catch (error) {
      next(error);
    }
  }

  async getRecordById(req: Request, res: Response, next: NextFunction) {
    try {
      const id = req.params.id as string;
      if (!id) {
        throw ApiError.badRequest("Record id is required");
      }

      const record = await this.recordServices.getRecordById(id);

      return res.status(200).json(new ApiResponse(200, "Record fetched", record));
    } catch (error) {
      next(error);
    }
  }

  async updateRecord(req: Request, res: Response, next: NextFunction) {
    try {
      const id = req.params.id as string;
      if (!id) {
        throw ApiError.badRequest("Record id is required");
      }

      const parsed = updateRecordSchema.safeParse(req.body);
      if (!parsed.success) {
        throw ApiError.badRequest("Invalid update data");
      }

      const updated = await this.recordServices.updateRecord(id, parsed.data);

      return res.status(200).json(new ApiResponse(200, "Record updated", updated));
    } catch (error) {
      next(error);
    }
  }

  async deleteRecord(req: Request, res: Response, next: NextFunction) {
    try {
      const id = req.params.id as string;
      if (!id) {
        throw ApiError.badRequest("Record id is required");
      }

      await this.recordServices.deleteRecord(id);

      return res.status(200).json(new ApiResponse(200, "Record deleted", null));
    } catch (error) {
      next(error);
    }
  }
}