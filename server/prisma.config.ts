import { config } from 'dotenv';
import { defineConfig } from 'prisma/config';

// Prisma 7 reads its settings here. Locally the values come from server/.env;
// on Render they come from the service's environment settings.
config({ path: '.env', quiet: true });

export default defineConfig({
  schema: 'prisma/schema.prisma',
  migrations: { path: 'prisma/migrations' },
  datasource: {
    // Migrations use the direct (not pooled) Neon connection.
    url: process.env.DIRECT_URL ?? process.env.DATABASE_URL ?? '',
  },
});
