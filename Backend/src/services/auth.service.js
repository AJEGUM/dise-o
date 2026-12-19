import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';
import * as usuarios from '../queries/usuarios.queries.js';
import { HttpError } from '../utils/http-error.js';

const SALT_ROUNDS = 10;
// Hash fijo para comparar aunque el correo no exista: el tiempo de respuesta no delata qué correos hay
const DUMMY_HASH = bcrypt.hashSync('contrasena-de-relleno', SALT_ROUNDS);

function toPublic(u) {
  return {
    id: u.id,
    nombre: u.nombre,
    correo: u.correo,
    ultimoAcceso: u.ultimo_acceso,
    creadoEn: u.creado_en,
  };
}

function signToken(u) {
  return jwt.sign({ sub: String(u.id), nombre: u.nombre }, env.jwt.secret, { expiresIn: env.jwt.expiresIn });
}

export async function register({ nombre, correo, contrasena }) {
  if (await usuarios.findByEmail(correo)) {
    throw new HttpError(409, 'Ese correo ya tiene una cuenta. Prueba a entrar.', 'correo');
  }
  const contrasenaHash = await bcrypt.hash(contrasena, SALT_ROUNDS);
  let id;
  try {
    id = await usuarios.create({ nombre, correo, contrasenaHash });
  } catch (err) {
    // Dos registros simultáneos con el mismo correo: lo resuelve el índice único
    if (err.code === 'ER_DUP_ENTRY') throw new HttpError(409, 'Ese correo ya tiene una cuenta. Prueba a entrar.', 'correo');
    throw err;
  }
  await usuarios.touchLastAccess(id);
  const usuario = await usuarios.findById(id);
  return { usuario: toPublic(usuario), token: signToken(usuario) };
}

export async function login({ correo, contrasena }) {
  const found = await usuarios.findByEmail(correo);
  const ok = await bcrypt.compare(contrasena, found?.contrasena_hash ?? DUMMY_HASH);
  if (!found || !ok) {
    throw new HttpError(401, 'El correo o la contraseña no coinciden.');
  }
  await usuarios.touchLastAccess(found.id);
  const usuario = await usuarios.findById(found.id);
  return { usuario: toPublic(usuario), token: signToken(usuario) };
}

export async function getProfile(id) {
  const usuario = await usuarios.findById(id);
  if (!usuario) throw new HttpError(404, 'La cuenta ya no existe.');
  return toPublic(usuario);
}
