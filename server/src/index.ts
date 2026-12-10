import { createApp } from './app';
import { loadEnv } from './lib/env';
import { logger } from './lib/logger';

const env = loadEnv();
const app = createApp({ serveClient: env.NODE_ENV === 'production' });

app.listen(env.PORT, () => {
  logger.info(`Server on http://localhost:${env.PORT}`);
});
