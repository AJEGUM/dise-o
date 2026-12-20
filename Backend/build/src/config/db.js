import mysql from 'mysql2/promise';
import { env } from './env.js';

/** Pool de conexiones compartido por toda la API. */
export const pool = mysql.createPool({
  ...env.db,
  waitForConnections: true,
  // Cada copia de la Lambda abre su propio pool: allá basta con 2 (DB_CONNECTION_LIMIT=2)
  connectionLimit: Number(process.env.DB_CONNECTION_LIMIT ?? 10),
  // DB_SSL=rds: conexión cifrada y verificada con los certificados de Amazon RDS
  ...(process.env.DB_SSL === 'rds' ? { ssl: 'Amazon RDS' } : {}),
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
