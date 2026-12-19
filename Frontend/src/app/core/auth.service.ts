import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Service, computed, inject, signal } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { API_URL } from './api';
import { SettingsService } from './settings.service';

export interface Usuario {
  id: number;
  nombre: string;
  correo: string;
  ultimoAcceso: string | null;
  creadoEn: string;
}

interface AuthResponse {
  usuario: Usuario;
  token: string;
}

interface Session extends AuthResponse {
  /** Si es false, la sesión vive en sessionStorage y se borra al cerrar el navegador. */
  remember: boolean;
}

const KEY = 'diseno.session.v1';

function readSession(): Session | null {
  try {
    const raw = localStorage.getItem(KEY) ?? sessionStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as Session) : null;
  } catch {
    return null;
  }
}

/** Lee la fecha de vencimiento del JWT (sin verificar la firma: eso lo hace el backend). */
function isExpired(token: string) {
  try {
    const payload = JSON.parse(atob(token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/')));
    return typeof payload.exp === 'number' && payload.exp * 1000 <= Date.now();
  } catch {
    return true;
  }
}

/** Mensaje legible a partir de un error de la API. */
export function apiErrorMessage(err: unknown): string {
  if (err instanceof HttpErrorResponse) {
    const msg = (err.error as { error?: { message?: string } } | null)?.error?.message;
    if (msg) return msg;
    // 0/502/504: backend apagado o inalcanzable. 404 sin JSON: la ruta no llegó al backend.
    if ([0, 404, 502, 504].includes(err.status)) {
      return 'No pudimos conectar con el servidor. Revisa que el backend esté corriendo.';
    }
  }
  return 'Algo salió mal. Intenta de nuevo.';
}

/** Sesión de la persona: registro, inicio de sesión y cierre contra la API (/api/auth). */
@Service()
export class AuthService {
  private readonly http = inject(HttpClient);
  private readonly settings = inject(SettingsService);

  private readonly session = signal<Session | null>(readSession());
  /** El token ya se comprobó con /api/auth/me en esta carga de la página. */
  private verified = false;

  readonly user = computed(() => this.session()?.usuario ?? null);
  readonly token = computed(() => this.session()?.token ?? null);

  /** La sesión se confirmó con el backend en esta carga. */
  isVerified() {
    return this.verified && this.isLoggedIn();
  }

  isLoggedIn() {
    const t = this.token();
    return !!t && !isExpired(t);
  }

  async login(correo: string, contrasena: string, remember: boolean) {
    const res = await firstValueFrom(this.http.post<AuthResponse>(`${API_URL}/auth/login`, { correo, contrasena }));
    this.start(res, remember);
    return res.usuario;
  }

  async register(nombre: string, correo: string, contrasena: string) {
    const res = await firstValueFrom(this.http.post<AuthResponse>(`${API_URL}/auth/registro`, { nombre, correo, contrasena }));
    this.start(res, true);
    return res.usuario;
  }

  /** Confirma con el backend que la sesión sigue siendo válida (una vez por carga). */
  async ensureValid(): Promise<boolean> {
    if (!this.isLoggedIn()) {
      this.logout();
      return false;
    }
    if (this.verified) return true;
    try {
      const { usuario } = await firstValueFrom(this.http.get<{ usuario: Usuario }>(`${API_URL}/auth/me`));
      this.session.update((s) => (s ? { ...s, usuario } : s));
      this.persist();
      this.syncProfile(usuario);
      this.verified = true;
      return true;
    } catch (err) {
      if (err instanceof HttpErrorResponse && (err.status === 401 || err.status === 404)) this.logout();
      return false;
    }
  }

  logout() {
    this.session.set(null);
    this.verified = false;
    try {
      localStorage.removeItem(KEY);
      sessionStorage.removeItem(KEY);
    } catch {
      /* almacenamiento no disponible */
    }
  }

  private start(res: AuthResponse, remember: boolean) {
    this.logout();
    this.session.set({ ...res, remember });
    this.verified = true;
    this.persist();
    this.syncProfile(res.usuario);
  }

  private persist() {
    const s = this.session();
    if (!s) return;
    try {
      (s.remember ? localStorage : sessionStorage).setItem(KEY, JSON.stringify(s));
    } catch {
      /* almacenamiento no disponible */
    }
  }

  /** El saludo y el menú de usuario de la app leen el nombre y el correo de los ajustes. */
  private syncProfile(u: Usuario) {
    this.settings.name.set(u.nombre);
    this.settings.email.set(u.correo);
  }
}
