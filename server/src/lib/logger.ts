import pino from 'pino';

export const logger = pino({
  level: process.env.NODE_ENV === 'test' ? 'silent' : 'info',
  // Never log passwords, cookies or keys.
  redact: ['req.headers.cookie', 'req.headers.authorization', '*.password', '*.passwordHash'],
});
