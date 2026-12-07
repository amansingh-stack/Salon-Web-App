import { z } from "zod";
import { passwordSchema } from "./password.schema";

export const registerSchema = z.object({
    fullName: z.string()
        .trim()
        .min(1, "Name is required.")
        .min(3, "Name must be at least 3 characters.")
        .max(120, "Name must be 120 characters or fewer."),
    email: z.string()
        .trim()
        .min(1, "Email is required.")
        .email("Please enter a valid email address.")
        .max(254, "Email must be 254 characters or fewer."),
    password: passwordSchema,
});

export type Register = z.infer<typeof registerSchema>;