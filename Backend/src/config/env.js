import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

// Carga Backend/.env con el soporte nativo de Node (sin dotenv)
const envPath = fileURLToPath(new URL('../../.env', import.meta.url));
if (existsSync(envPath)) process.loadEnvFile(envPath);

function required(name) {
  const value = process.env[name];
  if (!value) {
    throw new Error(`Falta la variable de entorno ${name}. Revisa Backend/.env (puedes copiar .env.example).`);
  }
  return value;
}

export const env = {
  port: Number(process.env.PORT ?? 3000),
  /** Uno o varios orígenes separados por coma. */
  corsOrigin: (process.env.CORS_ORIGIN ?? 'http://localhost:4200').split(',').map((o) => o.trim()).filter(Boolean),
  db: {
    host: process.env.DB_HOST ?? 'localhost',
    port: Number(process.env.DB_PORT ?? 3306),
    user: process.env.DB_USER ?? 'root',
    password: process.env.DB_PASSWORD ?? '',
    database: process.env.DB_NAME ?? 'diseno_db',
  },
  jwt: {
    secret: required('JWT_SECRET'),
    expiresIn: process.env.JWT_EXPIRES_IN ?? '7d',
  },
};
