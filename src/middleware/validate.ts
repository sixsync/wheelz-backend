import { Request, Response, NextFunction } from "express";
import { ZodSchema, ZodError } from "zod";

/** Validates req.body against a Zod schema. Returns 400 with field errors on failure. */
export function validate<T>(schema: ZodSchema<T>) {
  return (req: Request, res: Response, next: NextFunction) => {
    const result = schema.safeParse(req.body);
    if (!result.success) {
      const formatted = (result.error as ZodError).errors.map((e) => ({
        field: e.path.join("."),
        message: e.message,
      }));
      res.status(400).json({ ok: false, error: "Validation failed", details: formatted });
      return;
    }
    req.body = result.data;
    next();
  };
}
