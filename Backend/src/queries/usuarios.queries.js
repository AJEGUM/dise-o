import { pool } from '../config/db.js';

/*
 * Consultas SQL de la tabla `usuarios`.
 * Siempre con parámetros (?) para evitar inyección SQL.
 */

const PUBLIC_COLUMNS = 'id, nombre, correo, ultimo_acceso, creado_en';

export async function findByEmail(correo) {
  const [rows] = await pool.execute(
    `SELECT id, nombre, correo, contrasena_hash, ultimo_acceso, creado_en
       FROM usuarios
      WHERE correo = ?
      LIMIT 1`,
    [correo],
  );
  return rows[0] ?? null;
}

export async function findById(id) {
  const [rows] = await pool.execute(`SELECT ${PUBLIC_COLUMNS} FROM usuarios WHERE id = ? LIMIT 1`, [id]);
  return rows[0] ?? null;
}

export async function create({ nombre, correo, contrasenaHash }) {
  const [result] = await pool.execute(
    'INSERT INTO usuarios (nombre, correo, contrasena_hash) VALUES (?, ?, ?)',
    [nombre, correo, contrasenaHash],
  );
  return result.insertId;
}

export async function touchLastAccess(id) {
  await pool.execute('UPDATE usuarios SET ultimo_acceso = NOW() WHERE id = ?', [id]);
}
