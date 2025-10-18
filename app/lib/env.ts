import { z } from "zod";

const envSchema = z.object({
  BETTER_AUTH_URL: z.url().default("http://localhost:3000"),
  BETTER_AUTH_TELEMETRY: z.string().default("0"),
});

export const env = envSchema.parse(process.env);

export type Env = z.infer<typeof envSchema>;
