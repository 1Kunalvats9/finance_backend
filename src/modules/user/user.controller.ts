import { NextFunction, Request, Response } from "express";
import { UserService } from "./user.service";
import { z } from "zod";
import { ApiResponse } from "../../utils/ApiResponse";
import { ApiError } from "../../utils/ApiError";

const updateStatusSchema = z.object({
  status: z.enum(["ACTIVE", "INACTIVE"]),
});

const updateRoleSchema = z.object({
  role: z.enum(["VIEWER", "ANALYST", "ADMIN"]),
});

export class UserController {
  private userService: UserService;
  constructor() {
    this.userService = new UserService();
    this.getAllUsers = this.getAllUsers.bind(this)
    this.getUserById = this.getUserById.bind(this)
    this.updateUserStatus = this.updateUserStatus.bind(this)
    this.updateUserRole = this.updateUserRole.bind(this)
  }

  
  async getAllUsers(req: Request, res: Response, next: NextFunction) {
    try {
      const users = await this.userService.getAllUsers();
      return res.status(200).json(new ApiResponse(200, "users fetched successfully", users));
    } catch (error) {
      next(error);
    }
  }

  async getUserById(req: Request, res: Response, next: NextFunction) {
    try {
      const id = req.params.id as string;
      if (!id) {
        throw ApiError.badRequest("User id is required");
      }

      const user = await this.userService.getUserById(id);

      return res.status(200).json(new ApiResponse(200, "user fetched successfully", user));

    } catch (error) {
      next(error);
    }
  }

  async updateUserStatus(req: Request, res: Response, next: NextFunction) {
    try {
      const id = req.params.id as string;
      const parsed = updateStatusSchema.safeParse(req.body);
      if (!parsed.success) {
        throw new ApiError(400, "Validation failed")
      }
      const user = await this.userService.updateUserStatus(id,parsed.data.status);
      return res.status(200).json(new ApiResponse(200, "status updated", user));

    } catch (error) {
      next(error);
    }
  }

  async updateUserRole(req: Request, res: Response, next: NextFunction) {
    try {
      const id = req.params.id as string;

      const parsed = updateRoleSchema.safeParse(req.body);
      if (!parsed.success) {
        throw new ApiError(400, "Validation failed")
      }

      const user = await this.userService.updateUserRole(id,parsed.data.role);

      return res.status(200).json(new ApiResponse(200, "role updated", user));
    } catch (error) {
      next(error);
    }
  }
}