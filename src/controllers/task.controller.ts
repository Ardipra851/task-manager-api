import { ResponseError } from "../errors/response.error";
import {
  GetTaskRequest,
  TaskRequest,
  UpdateTaskRequest,
} from "../models/task.model";
import { TaskService } from "../services/task.service";
import { RequestUser } from "../type/user.request";
import { NextFunction, Response } from "express";

export class TaskController {
  static async create(req: RequestUser, res: Response, next: NextFunction) {
    try {
      const userId = Number(req.user!.id);
      const request: TaskRequest = req.body;
      const response = await TaskService.create(userId, request);
      res.status(201).json(response);
    } catch (error) {
      next(error);
    }
  }

  static async getAll(req: RequestUser, res: Response, next: NextFunction) {
    try {
      const userId: number = req.user!.id;
      let createdAt: string | undefined;
      if (typeof req.query.createdAt === "string") {
        createdAt = req.query.createdAt;
      } else if (req.query.createdAt !== undefined) {
        throw new ResponseError(400, "Invalid date format");
      }
      const filters = { createdAt: req.query.createdAt ?? "" };
      const response = await TaskService.getAll(userId, filters);
      res.status(200).json(response);
    } catch (error) {
      next(error);
    }
  }

  static async getById(req: RequestUser, res: Response, next: NextFunction) {
    try {
      const request: GetTaskRequest = {
        id: Number(req.params.taskId),
      };
      const userId = Number(req.user!.id);
      const response = await TaskService.getById(userId, request);
      res.status(200).json(response);
    } catch (error) {
      next(error);
    }
  }

  static async update(req: RequestUser, res: Response, next: NextFunction) {
    try {
      const userId = Number(req.user!.id);
      const request: UpdateTaskRequest = req.body;
      request.id = Number(req.params.taskId);
      const response = await TaskService.update(userId, request);
      res.status(200).json(response);
    } catch (error) {
      next(error);
    }
  }

  static async delete(req: RequestUser, res: Response, next: NextFunction) {
    try {
      const userId = Number(req.user!.id);
      const request: GetTaskRequest = {
        id: Number(req.params.taskId),
      };
      await TaskService.delete(userId, request);
      res.status(200).json({ response: true, message: "Task deleted" });
    } catch (error) {
      next(error);
    }
  }
}
