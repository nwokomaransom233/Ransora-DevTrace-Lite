import cors from 'cors';
import express from 'express';
import { errorHandler } from './middleware/errorHandler.js';
import { notFoundHandler } from './middleware/notFoundHandler.js';
import apiRoutes from './routes/index.js';

/**
 * Build and configure the Express application without binding a network port.
 * @returns {import('express').Express}
 */
export function createApp() {
  const app = express();

  const corsOriginEnv = process.env.CORS_ORIGIN;
  const corsOptions = corsOriginEnv
    ? {
        origin: corsOriginEnv
          .split(',')
          .map((origin) => origin.trim())
          .filter(Boolean)
      }
    : {};

  app.use(cors(corsOptions));
  app.use(express.json({ limit: '100kb' }));

  app.use('/api', apiRoutes);

  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
}

const app = createApp();
export default app;
