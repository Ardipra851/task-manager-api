import express from "express";
import { TaskController } from "../controllers/task.controller";
import { authMiddleware } from "../middlewares/auth.middleware";

const api = express.Router();
api.use(authMiddleware);
api.post("/tasks", TaskController.create);
api.get("/tasks", TaskController.getAll);
api.get("/tasks/:taskId", TaskController.getById);
api.put("/tasks/:taskId", TaskController.update);
api.delete("/tasks/:taskId", TaskController.delete);

export default api;
