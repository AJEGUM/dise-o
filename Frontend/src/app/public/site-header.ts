import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Moon, Sun } from 'lucide';
import { SettingsService } from '../core/settings.service';
import { Icon } from '../shared/icon';
import { Logo } from '../shared/logo';

export interface SectionLink {
  id: string;
  label: string;
}

/** Barra superior del sitio público: secciones, tema y acceso. */
@Component({
  selector: 'app-site-header',
  imports: [RouterLink, Icon, Logo],
  template: `
    <header class="bar" [class.scrolled]="scrolled()">
      <div class="wrap flex h-[68px] items-center gap-3">
        <app-logo destination="volver arriba" />

        <nav class="ml-8 hidden items-center gap-1 md:flex" aria-label="Secciones">
          @for (l of links; track l.id) {
            <a class="nav" [href]="'#' + l.id" (click)="go($event, l.id)">{{ l.label }}</a>
          }
        </nav>

        <div class="ml-auto flex items-center gap-1.5">
          <button
            type="button"
            class="pressable grid size-10 place-items-center rounded-xl text-[var(--ink-soft)] hover:bg-[var(--line)]"
            (click)="settings.toggleTheme()"
            [attr.aria-label]="settings.resolvedTheme() === 'dark' ? 'Cambiar a tema claro' : 'Cambiar a tema oscuro'"
          >
            <span class="theme-icon grid place-items-center" [attr.data-dark]="settings.resolvedTheme() === 'dark'">
              <app-icon class="sun" [icon]="icons.Sun" [size]="19" />
              <app-icon class="moon" [icon]="icons.Moon" [size]="19" />
            </span>
          </button>
          <a routerLink="/entrar" class="btn hidden px-3 text-[var(--ink)] hover:bg-[var(--line)] min-[400px]:inline-flex">Entrar</a>
          <a routerLink="/registro" class="btn btn-primary">Crear cuenta</a>
        </div>
      </div>
    </header>
  `,
  styles: `
    :host {
      position: sticky;
      top: 0;
      z-index: 40;
      display: block;
    }
    .bar {
      transition: background-color 200ms ease, box-shadow 200ms ease;
    }
    .bar.scrolled {
      background: color-mix(in oklab, var(--canvas) 84%, transparent);
      backdrop-filter: blur(12px) saturate(1.4);
      box-shadow: 0 1px 0 var(--line);
    }
    .nav {
      display: inline-flex;
      align-items: center;
      height: 36px;
      padding: 0 12px;
      border-radius: 10px;
      font-size: 0.93rem;
      font-weight: 520;
      color: var(--ink-soft);
      transition: color 150ms ease, background-color 150ms ease;
    }
    @media (hover: hover) and (pointer: fine) {
      .nav:hover {
        color: var(--ink);
        background: var(--line);
      }
    }
  `,
  host: {
    '(window:scroll)': 'onScroll()',
  },
})
export class SiteHeader {
  protected readonly settings = inject(SettingsService);
  protected readonly icons = { Sun, Moon };
  protected readonly scrolled = signal(false);

  protected readonly links: SectionLink[] = [
    { id: 'producto', label: 'Producto' },
    { id: 'proyectos', label: 'Proyectos' },
    { id: 'paletas', label: 'Paletas' },
    { id: 'equipo', label: 'Equipo' },
  ];

  protected onScroll() {
    const s = window.scrollY > 8;
    if (s !== this.scrolled()) this.scrolled.set(s);
  }

  /** Desplaza a la sección y le pasa el foco, sin pasar por el router. */
  protected go(e: MouseEvent, id: string) {
    const target = document.getElementById(id);
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({ behavior: this.settings.reducedMotion() ? 'auto' : 'smooth', block: 'start' });
    target.focus({ preventScroll: true });
  }
}
