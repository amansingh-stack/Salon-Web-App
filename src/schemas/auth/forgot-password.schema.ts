import { z } from "zod";

export const forgotPasswordSchema = z.object({
    email: z.string()
        .trim()
        .min(1, "Email is required.")
        .email("Please enter a valid email address.")
        .max(254, "Email must be 254 characters or fewer."),
})

export type ForgotPassword = z.infer<typeof forgotPasswordSchema>;