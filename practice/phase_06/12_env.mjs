// Phase 6, Topic 13: settings come from the environment, and the server refuses to start without them.
// Try 1:  node 12_env.mjs
// Try 2:  SESSION_SECRET=abc node 12_env.mjs
// Try 3:  SESSION_SECRET=a-long-practice-secret-of-32-chars-or-more node 12_env.mjs
// Or keep the settings in a file that is NOT committed:  node --env-file=.env 12_env.mjs
import { z } from "zod";

const envSchema = z.object({
  SESSION_SECRET: z.string({ error: "is missing" }).min(32, "must be at least 32 characters"),
  PORT: z.coerce.number().int().min(1).max(65535).default(4604),
});

const parsed = envSchema.safeParse(process.env);

if (!parsed.success) {
  // Print the NAME of each wrong setting, never its value: a value can be a secret.
  console.error("Cannot start. Fix these settings:");
  for (const issue of parsed.error.issues) {
    console.error(` - ${issue.path.join(".")}: ${issue.message}`);
  }
  process.exit(1);
}

const env = parsed.data;
console.log(`Started. Port ${env.PORT}. Secret is ${env.SESSION_SECRET.length} characters long (value not printed).`);
