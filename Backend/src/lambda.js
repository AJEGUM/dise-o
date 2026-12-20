import serverless from 'serverless-http';
import app from './app.js';

/** Punto de entrada para AWS Lambda: la misma app de Express, envuelta. */
export const handler = serverless(app);
