import { config as dotenv } from 'dotenv';
import * as z from 'zod';

import { type Env, EnvSchema } from '@/schema/env';

const files = [
  '.env',
  '.env.development',
  '.env.development.local',
  '.env.test',
  '.env.test.local',
  '.env.production',
  '.env.production.local',
  '.env.local',
];

dotenv({ path: files, override: true, quiet: true });

const { data, error, success } = EnvSchema.safeParse(process.env);

const config = (): Env => {
  if (success) return data;

  const NODE_ENV = process.env['NODE_ENV'] || 'unknown';

  console.error(`Error parsing \`.env.${NODE_ENV}\` file:`);
  console.error(JSON.stringify(z.treeifyError(error).properties, undefined, 2));

  process.exit(1);
};

export const env = config();
