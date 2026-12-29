import { env } from "cloudflare:workers";
import { drizzleAdapter } from "@better-auth/drizzle-adapter";
import { betterAuth } from "better-auth";

import { db } from "@/db";
import * as schema from "@/db/schema";
import { createEntityId } from "@/lib/entity-ids";

export const auth = betterAuth({
  baseURL: env.BETTER_AUTH_URL,
  secret: env.BETTER_AUTH_SECRET,
  database: drizzleAdapter(db, { provider: "sqlite", schema, usePlural: true }),
  emailAndPassword: { enabled: true },
  session: {
    // Skips a D1 read on most requests. A revoked session can stay valid for up to 5 minutes.
    cookieCache: { enabled: true, maxAge: 300 },
  },
  advanced: {
    database: { generateId: ({ model }) => createEntityId(model) },
  },
});
