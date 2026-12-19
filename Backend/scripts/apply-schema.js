/**
 * Aplica database/schema.sql usando las credenciales de .env.
 * Crea la base y las tablas si no existen (no borra nada).
 * Uso: npm run db:schema
 */
import { readFile } from 'node:fs/promises';
import mysql from 'mysql2/promise';
import { env } from '../src/config/env.js';

const sql = await readFile(new URL('../database/schema.sql', import.meta.url), 'utf8');
const { database, ...server } = env.db; // conecta sin base: el script la crea

try {
  const conn = await mysql.createConnection({ ...server, multipleStatements: true });
  await conn.query(sql);
  await conn.end();
  console.log(`Esquema aplicado: base "${database}" lista.`);
} catch (err) {
  console.error(`No se pudo aplicar el esquema: ${err.code ?? ''} ${err.message}`);
  process.exitCode = 1;
}
