import { email, z } from "zod";

export const signInSchema = z.object({
  email: z.email("Invalid email address"),
  password: z.string().min(6, "Password is required"),
});

export const signUpSchema = z
  .object({
    email: z.email("Invalid email address"),
    password: z.string().min(6, "Password must be minimum 6 characters"),
    confirmPassword: z.string().min(6, "Password must be minimum 6 characters"),
    firstName: z.string().min(3, "Name must must be at least 3 characters"),
    lastName: z.string().min(3, "Name must must be at least 3 characters"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    path: ["confirmPassword"],
    message: "Passwords do not match",
  });
