import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';
import { HttpError } from '../utils/http-error.js';

/** Exige un token válido en `Authorization: Bearer <token>` y deja el usuario en req.user. */
export function requireAuth(req, _res, next) {
  const [scheme, token] = (req.headers.authorization ?? '').split(' ');
  if (scheme !== 'Bearer' || !token) {
    throw new HttpError(401, 'Inicia sesión para continuar.');
  }
  try {
    const payload = jwt.verify(token, env.jwt.secret);
    req.user = { id: Number(payload.sub), nombre: payload.nombre };
    next();
  } catch {
    throw new HttpError(401, 'Tu sesión venció. Vuelve a entrar.');
  }
}
