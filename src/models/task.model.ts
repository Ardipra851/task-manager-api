import { Task } from "@prisma/client";

export type TaskResponse = {
  id: number;
  title: string;
  description?: string | "";
  status: "PENDING" | "ONPROGRESS" | "COMPLETED";
  createdAt: Date;
  updatedAt: Date;
  userId: number;
};

export type GetTaskRequest = {
  id: number;
};

export type TaskRequest = {
  id?: number;
  title: string;
  description?: string | "";
  status: "PENDING" | "ONPROGRESS" | "COMPLETED";
};

export type UpdateTaskRequest = {
  id: number;
  title: string;
  description?: string | "";
  status: "PENDING" | "ONPROGRESS" | "COMPLETED";
};

export function toResponseTask(task: Task): TaskResponse {
  return {
    id: task.id,
    title: task.title,
    description: task.description || "",
    status: task.status,
    createdAt: task.createdAt,
    updatedAt: task.updatedAt,
    userId: task.userId,
  };
}
