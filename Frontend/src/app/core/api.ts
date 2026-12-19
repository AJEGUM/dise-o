import { isDevMode } from '@angular/core';

/**
 * Dirección base de la API.
 * - Desarrollo: el backend de `Backend/` (`npm run dev`), que acepta a localhost:4200 por CORS.
 * - Producción: `/api` en el mismo dominio que sirve la página.
 */
export const API_URL = isDevMode() ? 'http://localhost:3000/api' : '/api';
