import { PrismaClient } from '@prisma/client';
import pg from 'pg';
import { config } from './config.js';

// D3-11 (#124): the Cloud Run DATABASE_URL secret pins connection_limit=3, which queued 20 concurrent requests.
// Per instance 7 Prisma + 3 session connections; max 2 instances = 20, under db-f1-micro's 25 max_connections.
const prismaUrl = new URL(config.databaseUrl);
prismaUrl.searchParams.set('connection_limit', '7');
export const prisma = new PrismaClient({ datasourceUrl: prismaUrl.toString() });

// Plain pg pool used only by the session store (connect-pg-simple), on the same database as Prisma.
export const pgPool = new pg.Pool({ connectionString: config.databaseUrl, max: 3 });
