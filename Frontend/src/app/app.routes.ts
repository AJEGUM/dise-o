import { Routes } from '@angular/router';
import { authGuard, guestGuard } from './core/auth.guards';

export const routes: Routes = [
  /* ---------- Sitio público ---------- */
  {
    path: '',
    pathMatch: 'full',
    title: 'Diseño · Espacio de trabajo para estudios creativos',
    loadComponent: () => import('./public/landing/landing').then((m) => m.Landing),
  },
  {
    path: '',
    canActivate: [guestGuard],
    loadComponent: () => import('./public/auth/auth-layout').then((m) => m.AuthLayout),
    children: [
      { path: 'entrar', title: 'Entrar · Diseño', loadComponent: () => import('./public/auth/entrar').then((m) => m.Entrar) },
      { path: 'registro', title: 'Crear cuenta · Diseño', loadComponent: () => import('./public/auth/registro').then((m) => m.Registro) },
    ],
  },

  /* ---------- Espacio de trabajo ---------- */
  {
    path: 'app',
    canActivate: [authGuard],
    loadComponent: () => import('./layout/workspace').then((m) => m.Workspace),
    children: [
      { path: '', title: 'Inicio · Diseño', loadComponent: () => import('./pages/inicio/inicio').then((m) => m.Inicio) },
      { path: 'proyectos', title: 'Proyectos · Diseño', loadComponent: () => import('./pages/proyectos/proyectos').then((m) => m.Proyectos) },
      { path: 'paletas', title: 'Paletas · Diseño', loadComponent: () => import('./pages/paletas/paletas').then((m) => m.Paletas) },
      { path: 'ajustes', title: 'Ajustes · Diseño', loadComponent: () => import('./pages/ajustes/ajustes').then((m) => m.Ajustes) },
    ],
  },
  { path: '**', redirectTo: '' },
];
