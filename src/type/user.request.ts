import { Request } from "express";
import { Payload } from "../utils/jwt.util";

export interface RequestUser extends Request {
  user?: Payload;
}
