import 'dotenv/config';
import { z } from 'zod';

const envSchema = z.object({
  DATABASE_URL: z.string().min(1),
  BOT_TOKEN: z.string().min(1),
  PORT: z.coerce.number().int().positive().default(3001),
  FRONTEND_ORIGIN: z.string().min(1).default('http://localhost:5173'),
  INIT_DATA_MAX_AGE_SECONDS: z.coerce.number().int().positive().default(86400),
});

export const env = envSchema.parse(process.env);
