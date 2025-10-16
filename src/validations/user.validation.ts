import z, { ZodType } from "zod";

export class UserValidation {
  static readonly REGISTER: ZodType = z.object({
    first_name: z.string().min(3).max(100),
    last_name: z.string().min(3).max(100).optional(),
    email: z.string().email().min(3).max(100),
    password: z.string().min(6).max(100),
  });

  static readonly LOGIN: ZodType = z.object({
    email: z.string().email().min(3).max(100),
    password: z.string().min(6).max(100),
  });
}
