import mysql from 'mysql2/promise';
import { env } from './env.js';

/** Pool de conexiones compartido por toda la API. */
export const pool = mysql.createPool({
  ...env.db,
  waitForConnections: true,
  connectionLimit: 10,
  charset: 'utf8mb4',
});

/** Comprueba la conexión al arrancar para fallar con un mensaje claro. */
export async function checkDatabase() {
  const conn = await pool.getConnection();
  try {
    await conn.ping();
  } finally {
    conn.release();
  }
}
