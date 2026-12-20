import { isDevMode } from '@angular/core';

/**
 * Dirección base de la API.
 * - Desarrollo: el backend de `Backend/` (`npm run dev`), que acepta a localhost:4200 por CORS.
 * - Producción: la API en AWS. Es otro dominio que el de la página (Cloudflare Pages),
 *   así que va la dirección completa, y la de la página debe estar en CORS_ORIGIN de la Lambda.
 */
export const API_URL = isDevMode() ? 'http://localhost:3000/api' : 'https://api-diseno.ajegumdev.com/api';
