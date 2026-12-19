import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Logo } from '../shared/logo';

interface Credit {
  name: string;
  href: string;
}

@Component({
  selector: 'app-site-footer',
  imports: [RouterLink, Logo],
  template: `
    <footer class="foot">
      <div class="wrap grid gap-10 py-14 md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)_minmax(0,1.4fr)]">
        <div>
          <app-logo destination="volver a la página principal" />
          <p class="mt-4 max-w-xs text-sm leading-relaxed text-[var(--muted)]">
            Demo de un espacio de trabajo para estudios creativos, hecha con Angular y Tailwind. Usa datos de ejemplo.
          </p>
        </div>

        <nav aria-label="Enlaces del pie">
          <ul class="flex flex-col gap-2.5 text-sm">
            <li><a routerLink="/entrar" class="f-link">Entrar</a></li>
            <li><a routerLink="/registro" class="f-link">Crear cuenta</a></li>
          </ul>
        </nav>

        <div class="text-sm leading-relaxed text-[var(--muted)]">
          <p>
            Fotos de Unsplash:
            @for (c of photos; track c.href; let last = $last) {
              <a [href]="c.href" class="f-link" rel="noopener">{{ c.name }}</a>{{ last ? '.' : ', ' }}
            }
          </p>
          <p class="mt-2">
            Videos de Pexels:
            @for (c of videos; track c.href; let last = $last) {
              <a [href]="c.href" class="f-link" rel="noopener">{{ c.name }}</a>{{ last ? '.' : ', ' }}
            }
          </p>
        </div>
      </div>
    </footer>
  `,
  styles: `
    .foot {
      box-shadow: inset 0 1px 0 var(--line);
    }
    .f-link {
      color: var(--ink-soft);
      text-decoration: underline;
      text-decoration-color: var(--line-strong);
      text-underline-offset: 3px;
      transition: color 150ms ease, text-decoration-color 150ms ease;
    }
    @media (hover: hover) and (pointer: fine) {
      .f-link:hover {
        color: var(--ink);
        text-decoration-color: var(--accent);
      }
    }
  `,
})
export class SiteFooter {
  protected readonly photos: Credit[] = [
    { name: 'Andy Brown', href: 'https://unsplash.com/photos/8dgFq8Vbelo' },
    { name: 'avansear', href: 'https://unsplash.com/photos/OzPYWf4Db0c' },
    { name: 'Anna Khromova', href: 'https://unsplash.com/photos/8zq9mxD_lno' },
    { name: 'Blake Wisz', href: 'https://unsplash.com/photos/x8q9Qdp1l9U' },
    { name: 'Dennis Zhang', href: 'https://unsplash.com/photos/kcAyIkLfJr8' },
    { name: 'Vitaly Gariev (equipo)', href: 'https://unsplash.com/photos/__TSjoAY5cE' },
    { name: 'Vitaly Gariev (taller)', href: 'https://unsplash.com/photos/Wj1-mP6_mLs' },
  ];
  protected readonly videos: Credit[] = [
    { name: 'tinta naranja', href: 'https://www.pexels.com/video/orange-ink-in-water-7794279/' },
    { name: 'tinta cálida', href: 'https://www.pexels.com/video/orange-ink-in-water-7794281/' },
    { name: 'pintura marmolada', href: 'https://www.pexels.com/video/pattern-abstract-slow-motion-colours-4003945/' },
  ];
}
