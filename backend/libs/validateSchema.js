import { email, z } from "zod";

const registerSchema = z.object({
  email: z.email("Invalid email address"),
  password: z.string().min(6, "Password must be minimum 6 characters"),
  confirmPassword: z.string().min(6, "Password must be minimum 6 characters"),
  firstName: z.string().min(3, "Name must must be at least 3 characters"),
  lastName: z.string().min(3, "Name must must be at least 3 characters"),
});

const loginSchema = z.object({
  email: z.email("Invalid email address"),
  password: z.string().min(6, "Password is required"),
});

export { registerSchema, loginSchema };
