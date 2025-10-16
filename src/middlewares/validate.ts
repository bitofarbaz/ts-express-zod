import { Request, Response, NextFunction, RequestHandler } from "express";
import { ZodObject, ZodError } from "zod";
import { createRequestBodySchema } from "../schemas/request-body.schema";

/**
 * Factory function to create a Zod validation middleware for Express routes.
 * @param Schema The Zod schema to validate req.body against.
 */
export const validate = <T>(
  Schema: ZodObject,
  handler: (
    req: ValidatedRequest<T>,
    res: Response,
    next: NextFunction
  ) => void | Promise<void>,
  ...handlers: RequestHandler[]
) => [
  (req: Request, res: Response, next: NextFunction) => {
    try {
      // Zod's parse method validates and coerces the request body
      const parsed = createRequestBodySchema(Schema).parse(req.body);
      Object.assign(req, { parsed: parsed.message.data });

      // If validation succeeds, proceed to the route handler
      next();
    } catch (error) {
      // If validation fails, it's a ZodError
      if (error instanceof ZodError) {
        return res.status(400).json({
          message: "Validation failed",
          errors: error.issues.map((issue) => ({
            field: issue.path.join("."),
            message: issue.message,
          })),
        });
      }
      // For any other unexpected error, return a 500
      return res.status(500).json({ message: "Internal Server Error" });
    }
  },
  handler as RequestHandler,
  ...handlers,
];

export type ValidatedRequest<T> = Request & { parsed: T };
