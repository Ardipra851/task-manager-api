import { Prisma } from "@prisma/client";
import { prismaClient } from "../applications/db";
import {
  GetTaskRequest,
  TaskRequest,
  TaskResponse,
  toResponseTask,
  UpdateTaskRequest,
} from "../models/task.model";
import { TaskValidation } from "../validations/task.validation";
import { Validation } from "../validations/validate";
import { ResponseError } from "../errors/response.error";

export class TaskService {
  static async checkUser(userId: number): Promise<void> {
    const user = await prismaClient.user.findUnique({
      where: {
        id: userId,
      },
    });

    if (!user) {
      throw new ResponseError(404, "User not found");
    }
  }
  static async create(
    userId: number,
    request: TaskRequest
  ): Promise<TaskResponse> {
    // Periksa apakah user terdaftar
    await this.checkUser(userId);
    // Validasi request
    const taskRequest = Validation.validate(TaskValidation.CREATE, request);
    // Simpan data ke database
    const task = await prismaClient.task.create({
      data: {
        ...taskRequest,
        userId: userId,
      },
    });

    return toResponseTask(task);
  }
  static async getAll(
    userId: number,
    filters: { createdAt?: string }
  ): Promise<TaskResponse[]> {
    const where: Prisma.TaskWhereInput = { userId };

    if (filters.createdAt) {
      const dateInput = new Date(filters.createdAt);
      if (isNaN(dateInput.getTime())) {
        throw new ResponseError(400, "Invalid date format");
      }

      // Normalkan ke waktu sesuai timezone
      const startOfDay = new Date(dateInput);
      startOfDay.setHours(0, 0, 0, 0);

      const endOfDay = new Date(startOfDay);
      endOfDay.setHours(startOfDay.getHours() + 24);

      where.createdAt = {
        gte: startOfDay,
        lt: endOfDay,
      };
    }
    const tasks = await prismaClient.task.findMany({
      where,
    });
    return tasks.map(toResponseTask);
  }
  static async getById(
    userId: number,
    request: GetTaskRequest
  ): Promise<TaskResponse> {
    // Periksa apakah user terdaftar
    await this.checkUser(userId);
    // Validasi request
    const taskRequest = Validation.validate(TaskValidation.GET, request);
    // Ambil data dari database
    const task = await prismaClient.task.findUnique({
      where: {
        id: taskRequest.id,
      },
    });
    if (!task) {
      throw new ResponseError(404, "Task not found");
    }
    return toResponseTask(task);
  }
  static async update(
    userId: number,
    request: UpdateTaskRequest
  ): Promise<TaskResponse> {
    // Periksa apakah user terdaftar
    await this.checkUser(userId);
    // Validasi request
    const updateRequest = Validation.validate(TaskValidation.UPDATE, request);
    // Update data berdasarkan data dari request
    const updateTask = await prismaClient.task.update({
      where: {
        id: updateRequest.id,
      },
      data: {
        ...updateRequest,
      },
    });
    return toResponseTask(updateTask);
  }
  static async delete(userId: number, request: GetTaskRequest) {
    // Periksa apakah user terdaftar
    await this.checkUser(userId);
    // Validasi request
    const taskRequest = Validation.validate(TaskValidation.GET, request);
    // Hapus data
    await prismaClient.task.delete({
      where: {
        id: taskRequest.id,
      },
    });
    return true;
  }
}
