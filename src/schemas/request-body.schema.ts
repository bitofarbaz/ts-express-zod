import z, { ZodObject } from "zod";

// Helper function to safely parse the string input
const jsonStringParse = (val: string, ctx: z.RefinementCtx) => {
  try {
    return JSON.parse(val);
  } catch (e) {
    // Report an error if the string is not valid JSON
    ctx.addIssue({
      code: "custom",
      message: "Data string must be a valid JSON object.",
    });
    return z.NEVER; // Tells Zod this path failed
  }
};

export const createRequestBodySchema = (Schema: ZodObject) =>
  z.object({
    message: z.object({
      // The 'data' field can be a string OR the already-parsed object
      data: z
        .union([
          z.string().transform(jsonStringParse),
          z.record(z.string(), z.any()),
        ])
        .transform((val, ctx) => {
          const result = Schema.safeParse(val);
          if (result.success) {
            return result.data;
          } else {
            result.error.issues.forEach((issue) => ctx.addIssue({ ...issue }));
          }
        }),
    }),
  });
