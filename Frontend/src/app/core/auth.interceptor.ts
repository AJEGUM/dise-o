import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, throwError } from 'rxjs';
import { API_URL } from './api';
import { AuthService } from './auth.service';

/** Añade el token a las peticiones a la API y cierra la sesión si el backend la rechaza. */
export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const auth = inject(AuthService);
  const router = inject(Router);
  const token = auth.token();
  const isApi = req.url.startsWith(`${API_URL}/`);
  const isAuthForm = req.url === `${API_URL}/auth/login` || req.url === `${API_URL}/auth/registro`;
  // /me lo usan los guards, que ya redirigen solos (y conservan ?volver=)
  const isCheck = req.url === `${API_URL}/auth/me`;

  const request = token && isApi && !isAuthForm ? req.clone({ setHeaders: { Authorization: `Bearer ${token}` } }) : req;

  return next(request).pipe(
    catchError((err: unknown) => {
      if (err instanceof HttpErrorResponse && err.status === 401 && token && isApi && !isAuthForm && !isCheck) {
        auth.logout();
        router.navigate(['/entrar']);
      }
      return throwError(() => err);
    }),
  );
};
