import { DOCUMENT, Injectable, computed, effect, inject, signal } from '@angular/core';

export type ThemeMode = 'light' | 'dark' | 'system';
export type Density = 'comfortable' | 'compact';
export type Motion = 'full' | 'reduced';

export interface Accent {
  id: string;
  name: string;
  value: string;
}

export const ACCENTS: Accent[] = [
  { id: 'arcilla', name: 'Arcilla', value: '#d4502a' },
  { id: 'bosque', name: 'Bosque', value: '#2f7d5b' },
  { id: 'mar', name: 'Mar', value: '#2b6cb0' },
  { id: 'ocre', name: 'Ocre', value: '#b97d12' },
  { id: 'rosa', name: 'Rosa', value: '#cf4a72' },
  { id: 'grafito', name: 'Grafito', value: '#3d4048' },
];

interface Stored {
  theme: ThemeMode;
  accent: string;
  density: Density;
  motion: Motion;
  collapsed: boolean;
  name: string;
  email: string;
  role: string;
}

const KEY = 'diseno.settings.v1';

const DEFAULTS: Stored = {
  theme: 'system',
  accent: 'arcilla',
  density: 'comfortable',
  motion: 'full',
  collapsed: false,
  name: 'Ana Restrepo',
  email: 'ana@estudio.co',
  role: 'Directora de arte',
};

function read(): Stored {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? { ...DEFAULTS, ...JSON.parse(raw) } : DEFAULTS;
  } catch {
    return DEFAULTS;
  }
}

@Injectable({ providedIn: 'root' })
export class SettingsService {
  private readonly doc = inject(DOCUMENT);
  private readonly initial = read();

  readonly theme = signal<ThemeMode>(this.initial.theme);
  readonly accentId = signal(this.initial.accent);
  readonly density = signal<Density>(this.initial.density);
  readonly motion = signal<Motion>(this.initial.motion);
  readonly collapsed = signal(this.initial.collapsed);
  readonly name = signal(this.initial.name);
  readonly email = signal(this.initial.email);
  readonly role = signal(this.initial.role);

  private readonly systemDark = signal(false);
  private readonly systemReduced = signal(false);

  /** Movimiento reducido por el sistema o por el ajuste del usuario. */
  readonly reducedMotion = computed(() => this.motion() === 'reduced' || this.systemReduced());

  readonly resolvedTheme = computed<'light' | 'dark'>(() => {
    const t = this.theme();
    return t === 'system' ? (this.systemDark() ? 'dark' : 'light') : t;
  });

  readonly accent = computed(
    () => ACCENTS.find((a) => a.id === this.accentId()) ?? ACCENTS[0],
  );

  readonly initials = computed(() =>
    this.name()
      .split(' ')
      .filter(Boolean)
      .slice(0, 2)
      .map((p) => p[0]?.toUpperCase())
      .join(''),
  );

  constructor() {
    const mq = this.doc.defaultView?.matchMedia?.('(prefers-color-scheme: dark)');
    if (mq) {
      this.systemDark.set(mq.matches);
      mq.addEventListener('change', (e) => this.systemDark.set(e.matches));
    }
    const rm = this.doc.defaultView?.matchMedia?.('(prefers-reduced-motion: reduce)');
    if (rm) {
      this.systemReduced.set(rm.matches);
      rm.addEventListener('change', (e) => this.systemReduced.set(e.matches));
    }

    effect(() => {
      const root = this.doc.documentElement;
      root.dataset['theme'] = this.resolvedTheme();
      root.dataset['density'] = this.density();
      root.dataset['motion'] = this.motion();
      root.style.setProperty('--accent', this.accent().value);
    });

    effect(() => {
      const data: Stored = {
        theme: this.theme(),
        accent: this.accentId(),
        density: this.density(),
        motion: this.motion(),
        collapsed: this.collapsed(),
        name: this.name(),
        email: this.email(),
        role: this.role(),
      };
      try {
        localStorage.setItem(KEY, JSON.stringify(data));
      } catch {
        /* almacenamiento no disponible: se ignora */
      }
    });
  }

  toggleTheme() {
    this.theme.set(this.resolvedTheme() === 'dark' ? 'light' : 'dark');
  }
}
