import { z } from 'zod';

export const envSchema = z.object({
  DATABASE_URL: z.string().min(1),

  JWT_ACCESS_SECRET: z.string().min(1),

  JWT_ACCESS_EXPIRES_IN: z.string().min(1),
});

export type EnvSchema = z.infer<typeof envSchema>;
