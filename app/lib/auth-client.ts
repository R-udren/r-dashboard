import { env } from "@/lib/env";
import { createAuthClient } from "better-auth/vue";

export const authClient = createAuthClient({
  baseURL: env.BETTER_AUTH_URL,
});
