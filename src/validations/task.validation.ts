import z, { ZodType } from "zod";

export class TaskValidation {
  static readonly CREATE: ZodType = z.object({
    title: z.string().min(3).max(100),
    description: z.string().optional(),
    status: z.enum(["PENDING", "ONPROGRESS", "COMPLETED"]),
  });

  static readonly UPDATE: ZodType = z.object({
    id: z.number().positive(),
    title: z.string().min(3).max(100),
    description: z.string().optional(),
    status: z.enum(["PENDING", "ONPROGRESS", "COMPLETED"]),
  });

  static readonly GET: ZodType = z.object({
    id: z.number().positive(),
  });
}
