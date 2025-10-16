import { Response, NextFunction } from "express";
import { JWT } from "../utils/jwt.util";
import { RequestUser } from "../type/user.request";

export function authMiddleware(
  req: RequestUser,
  res: Response,
  next: NextFunction
) {
  const authHeader = req.headers.authorization;
  if (!authHeader && !authHeader?.startsWith(`Bearer `)) {
    return res.status(401).json({ message: "Unauthorized" });
  }

  const token = authHeader.split(" ")[1];
  if (!token) {
    return res.status(401).json({ message: "Unauthorized" });
  }
  const user = JWT.verify(token);
  if (!user) {
    return res.status(401).json({ message: "Unauthorized" });
  }
  req.user = user;
  next();
  return;
}
