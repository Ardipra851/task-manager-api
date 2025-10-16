import express from "express";
import { UserController } from "../controllers/user.controller";

const publicApi = express.Router();

publicApi.post("/auth/register", UserController.register);
publicApi.post("/auth/login", UserController.login);

export default publicApi;
