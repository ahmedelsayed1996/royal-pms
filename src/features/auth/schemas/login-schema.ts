import { z } from "zod";
export const loginSchema = z.object({
  email: z.string().trim().email("invalidEmail"),
  password: z.string().min(1, "requiredPassword"),
  remember: z.boolean(),
});
export type LoginValues = z.infer<typeof loginSchema>;
