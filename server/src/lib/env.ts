import { z } from 'zod';

// Reads and checks the environment once, at start-up. A missing value stops the
// server with a clear message instead of failing later.
const Env = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  PORT: z.coerce.number().int().positive().default(3000),
  DATABASE_URL: z
    .string()
    .min(1, 'DATABASE_URL is missing: copy server/.env.example to server/.env'),
  SESSION_SECRET: z.string().min(1).default('dev-only-secret'),
  RESEARCHER_EMAILS: z
    .string()
    .default('')
    .transform((s) =>
      s
        .split(',')
        .map((e) => e.trim().toLowerCase())
        .filter(Boolean),
    ),
  OPENAI_API_KEY: z.string().optional(),
  OPENAI_MODEL: z.string().optional(),
  SANDBOX_CAP: z.coerce.number().int().positive().default(20),
});

export type Env = z.infer<typeof Env>;

export function loadEnv(source: NodeJS.ProcessEnv = process.env): Env {
  const parsed = Env.safeParse(source);
  if (!parsed.success) {
    const problems = parsed.error.issues.map((i) => `  ${i.path.join('.')}: ${i.message}`);
    throw new Error(`Environment is not valid:\n${problems.join('\n')}`);
  }
  if (parsed.data.NODE_ENV === 'production' && parsed.data.SESSION_SECRET === 'dev-only-secret') {
    throw new Error('SESSION_SECRET must be set in production');
  }
  return parsed.data;
}
