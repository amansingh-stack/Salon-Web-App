import { z } from "zod";
import { passwordSchema } from "./password.schema";

export const resetPasswordSchema = z.object({
    newPassword: passwordSchema,
    confirmPassword: z.string(),
}).refine((data) => data.newPassword === data.confirmPassword, {
    message: "Passwords do not match.",
    path: ["confirmPassword"],
});

export type ResetPassword = z.infer<typeof resetPasswordSchema>;