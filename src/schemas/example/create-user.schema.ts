import z from "zod";

export const CreateUserSchema = z.object({
  email: z.email("Invalid email"),
  name: z.string().min(2, "Name must be greater than 2 characters"),
});

export type CreateUserDTO = z.infer<typeof CreateUserSchema>;
