import { NextFunction, Request, Response } from "express";
import { DashboardService } from "./dashboard.service";
import { ApiResponse } from "../../utils/ApiResponse";
import { ApiError } from "../../utils/ApiError";


export class DashboardController {
    private service: DashboardService;

    constructor(){
        this.service = new DashboardService()
        this.getTrends = this.getTrends.bind(this)
        this.getSummary = this.getSummary.bind(this)
    }

    async getSummary(req: Request, res: Response, next: NextFunction) {
        try{
            const summary = await this.service.getSummary()
            return res.status(200).json(new ApiResponse(200, "succesfully retrieved the summary", summary))
        }catch(err){
            next(err)
        }
    }

    async getTrends(req: Request, res: Response, next: NextFunction) {
        try{
            const trends = await this.service.getTrends();

            return res.status(200).json(new ApiResponse(200,"successfully retrieved the trends", trends))
        }catch(err){
            next(err)
        }
    }
}