// src/schemas/env.schema.ts (Server-only)
import { z } from "zod";

const serverEnvSchema = z.object({
    NODE_ENV: z.enum(["development", "test", "production"]).default("development"),
    BETTER_AUTH_SECRET: z.string().min(1, "BETTER_AUTH_SECRET cannot be empty."),
    DB_URL: z.string().min(1, "DB_URL cannot be empty."),
    NEXT_PUBLIC_BETTER_AUTH_URL: z.url("NEXT_PUBLIC_BETTER_AUTH_URL must be a valid URL."),
    NEXT_PUBLIC_SITE_NAME: z.string().min(1, "NEXT_PUBLIC_SITE_NAME cannot be empty."),
});

const parsed = serverEnvSchema.safeParse(process.env);

if (!parsed.success) {
    const details = parsed.error.issues
        .map((issue) => `• ${issue.path.join(".")}: ${issue.message}`)
        .join("\n");
    throw new Error(`Invalid environment configuration:\n${details}`);
}

export const Env = parsed.data;