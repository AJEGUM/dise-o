import { HttpError } from '../utils/http-error.js';

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const text = (v) => (typeof v === 'string' ? v.trim() : '');

/** Valida y normaliza el cuerpo del registro. */
export function validateRegister(req, _res, next) {
  const nombre = text(req.body?.nombre);
  const correo = text(req.body?.correo).toLowerCase();
  const contrasena = typeof req.body?.contrasena === 'string' ? req.body.contrasena : '';

  if (!nombre) throw new HttpError(400, 'Escribe tu nombre.', 'nombre');
  if (nombre.length > 120) throw new HttpError(400, 'El nombre es muy largo (máximo 120 caracteres).', 'nombre');
  if (!EMAIL.test(correo) || correo.length > 190) throw new HttpError(400, 'Revisa el correo: debe verse como nombre@dominio.com.', 'correo');
  if (contrasena.length < 8) throw new HttpError(400, 'Usa al menos 8 caracteres.', 'contrasena');
  if (contrasena.length > 72) throw new HttpError(400, 'La contraseña es muy larga (máximo 72 caracteres).', 'contrasena');

  req.body = { nombre, correo, contrasena };
  next();
}

/** Valida y normaliza el cuerpo del inicio de sesión. */
export function validateLogin(req, _res, next) {
  const correo = text(req.body?.correo).toLowerCase();
  const contrasena = typeof req.body?.contrasena === 'string' ? req.body.contrasena : '';

  if (!correo) throw new HttpError(400, 'Escribe tu correo.', 'correo');
  if (!contrasena) throw new HttpError(400, 'Escribe tu contraseña.', 'contrasena');

  req.body = { correo, contrasena };
  next();
}
