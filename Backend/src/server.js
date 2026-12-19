import app from './app.js';
import { checkDatabase } from './config/db.js';
import { env } from './config/env.js';

app.listen(env.port, async () => {
  console.log(`API lista en http://localhost:${env.port}/api`);
  try {
    await checkDatabase();
    console.log(`Conectada a MySQL (${env.db.database} en ${env.db.host}:${env.db.port})`);
  } catch (err) {
    console.error(`No se pudo conectar a MySQL: ${err.code ?? err.message}`);
    console.error('Revisa DB_USER / DB_PASSWORD en Backend/.env y que hayas corrido database/schema.sql.');
  }
});
