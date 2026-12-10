import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '../generated/prisma/client';

// One database client for the whole server. Import { db } from here, never create another.
// The running app uses the pooled Neon connection (DATABASE_URL).
const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL });
export const db = new PrismaClient({ adapter });
