import * as authService from '../services/auth.service.js';

/*
 * Los controladores solo traducen HTTP ↔ servicio.
 * Express 5 pasa al manejador de errores cualquier promesa rechazada.
 */

export async function register(req, res) {
  const result = await authService.register(req.body);
  res.status(201).json(result);
}

export async function login(req, res) {
  const result = await authService.login(req.body);
  res.json(result);
}

export async function me(req, res) {
  const usuario = await authService.getProfile(req.user.id);
  res.json({ usuario });
}
