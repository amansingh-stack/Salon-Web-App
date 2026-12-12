import { z } from "zod";

export const loginSchema = z.object({
    email: z.string()
        .trim()
        .min(1, "Email is required.")
        .email("Please enter a valid email address.")
        .max(254, "Email must be 254 characters or fewer."),
    password: z.string().min(1, { message: "Please enter a password." }).max(120, 'Password must be 120 characters or fewer'),
    rememberMe: z.boolean().optional()
});

export type Login = z.infer<typeof loginSchema>;