import { NextFunction, Request, Response } from "express";
import { UserRequest } from "../models/user.model";
import { UserService } from "../services/user.service";

export class UserController {
  static async register(req: Request, res: Response, next: NextFunction) {
    try {
      const request: UserRequest = req.body;
      const response = await UserService.register(request);
      res.status(201).json(response);
    } catch (error) {
      next(error);
    }
  }
  static async login(req: Request, res: Response, next: NextFunction) {
    try {
      const request: UserRequest = req.body;
      const response = await UserService.login(request);
      res.status(200).json(response);
    } catch (error) {
      next(error);
    }
  }
}
