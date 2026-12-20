import { HttpError } from '../utils/http-error.js';

/** 404 para rutas que no existen. */
export function notFound(req, _res, next) {
  next(new HttpError(404, `No existe la ruta ${req.method} ${req.originalUrl}.`));
}

/** Respuesta de error uniforme: { error: { message, field? } }. */
// eslint-disable-next-line no-unused-vars
export function errorHandler(err, _req, res, _next) {
  // JSON mal formado en el cuerpo
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ error: { message: 'El cuerpo de la petición no es JSON válido.' } });
  }
  if (err instanceof HttpError) {
    return res.status(err.status).json({ error: { message: err.message, field: err.field } });
  }
  // Base de datos caída o mal configurada
  if (['ECONNREFUSED', 'ER_ACCESS_DENIED_ERROR', 'ER_BAD_DB_ERROR'].includes(err.code)) {
    console.error('[db]', err.code, err.message);
    return res.status(503).json({ error: { message: 'No pudimos conectar con la base de datos. Intenta de nuevo en un momento.' } });
  }
  console.error(err);
  res.status(500).json({ error: { message: 'Algo salió mal en el servidor.' } });
}
