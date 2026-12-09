import { z } from "zod";

export const passwordSchema = z.string("Password is required.").trim()
    .min(8, { message: "Password must be at least 8 characters." })
    .max(120, { message: "Password must be 120 characters or fewer" })
    .regex(/[a-z]/, { message: "Requires a lowercase letter" })
    .regex(/[A-Z]/, { message: "Requires an uppercase letter" })
    .regex(/[0-9]/, { message: "Requires a number" });
    // .regex(/[^a-zA-Z0-9]/, { message: "Requires a special character" });

export type Password = z.infer<typeof passwordSchema>;