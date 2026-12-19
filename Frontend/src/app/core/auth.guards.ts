import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from './auth.service';

/** /app solo con sesión válida; si no, a /entrar recordando a dónde iba. */
export const authGuard: CanActivateFn = async (_route, state) => {
  const auth = inject(AuthService);
  const router = inject(Router);
  if (await auth.ensureValid()) return true;
  return router.createUrlTree(['/entrar'], { queryParams: { volver: state.url } });
};

/**
 * /entrar y /registro no tienen sentido con la sesión abierta. Si hay token, se confirma con el
 * backend; si el backend no responde, se queda en el formulario (así no hay bucle con authGuard).
 */
export const guestGuard: CanActivateFn = async () => {
  const auth = inject(AuthService);
  const router = inject(Router);
  if (auth.isLoggedIn() && (await auth.ensureValid())) return router.createUrlTree(['/app']);
  return true;
};
