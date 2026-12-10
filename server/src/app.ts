import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express, { type ErrorRequestHandler } from 'express';
import cookieParser from 'cookie-parser';
import { pinoHttp } from 'pino-http';
import type { HealthResponse } from '@app/shared';
import { db } from './lib/db';
import { logger } from './lib/logger';
import { accountsRouter } from './modules/accounts/router';
import { missionsRouter } from './modules/missions/router';
import { exportRouter } from './modules/export/router';
import { studyRouter } from './modules/study/router';
import { modelRouter } from './modules/model/router';
import { deskRouter } from './modules/desk/router';

export function createApp({ serveClient = false } = {}) {
  const app = express();
  app.disable('x-powered-by');
  app.set('trust proxy', 1); // Render sits behind a proxy
  app.use(express.json({ limit: '100kb' }));
  app.use(cookieParser());
  if (process.env.NODE_ENV !== 'test') app.use(pinoHttp({ logger }));

  app.get('/api/health', async (_req, res) => {
    const users = await db.user.count();
    const body: HealthResponse = { ok: true, users };
    res.json(body);
  });

  // Each module owns its routes. Mount points are fixed here so nobody edits this file later.
  app.use('/api', accountsRouter); // /api/auth/*, /api/me
  app.use('/api', missionsRouter); // /api/units, /api/missions/*
  app.use('/api/export', exportRouter);
  app.use('/api/study', studyRouter);
  app.use('/api', modelRouter); // /api/sandbox
  app.use('/api/desk', deskRouter);

  app.use('/api', (_req, res) => {
    res.status(404).json({ error: 'Not found' });
  });

  if (serveClient) {
    const here = path.dirname(fileURLToPath(import.meta.url));
    const clientDist = path.resolve(here, '../../client/dist');
    app.use(express.static(clientDist));
    app.get('/{*splat}', (_req, res) => {
      res.sendFile(path.join(clientDist, 'index.html'));
    });
  }

  const onError: ErrorRequestHandler = (err, _req, res, _next) => {
    logger.error(err);
    res.status(500).json({ error: 'Something went wrong' });
  };
  app.use(onError);

  return app;
}
