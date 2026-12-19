import { ApplicationRef, Component, ElementRef, computed, inject, signal, viewChild } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ArrowRight } from 'lucide';
import { CATEGORIES, Category, PROJECTS } from '../../core/data';
import { SettingsService } from '../../core/settings.service';
import { Icon } from '../../shared/icon';
import { ProjectCover } from '../../shared/project-cover';
import { Reveal } from '../../shared/reveal';
import { Segmented } from '../../shared/segmented';

type Filter = 'todos' | Category;

const fmt = new Intl.DateTimeFormat('es', { day: 'numeric', month: 'short' });

/** Tablero de proyectos de ejemplo con filtro por tipo de encargo. */
@Component({
  selector: 'app-projects-demo',
  imports: [RouterLink, Icon, ProjectCover, Reveal, Segmented],
  template: `
    <section id="proyectos" tabindex="-1" class="section" aria-labelledby="proyectos-t">
      <div class="wrap">
        <div class="flex flex-wrap items-end justify-between gap-x-12 gap-y-6">
          <div class="max-w-2xl">
            <h2 id="proyectos-t" class="h-section reveal" appReveal>Cada encargo con su portada y su fecha</h2>
            <p class="lede reveal mt-5" appReveal style="--d: 90ms">
              Branding, web, editorial y producto en el mismo tablero, ordenados por entrega. Filtra por tipo y mira
              qué viene primero.
            </p>
          </div>
          <div class="filters reveal" appReveal style="--d: 160ms">
            <app-segmented [options]="options" [value]="filter()" (valueChange)="select($event)" label="Filtrar por tipo de encargo" />
          </div>
        </div>

        <p class="mt-8 text-sm text-[var(--muted)]" aria-live="polite">
          {{ visible().length }} de {{ total }} proyectos{{ filter() === 'todos' ? '' : ' de ' + filter() }}
        </p>

        <ul #grid class="grid-list mt-4">
          @for (p of visible(); track p.id) {
            <li class="tile" [style.--vt]="'tile-' + p.id">
              <app-project-cover class="cover" [project]="p" />
              <div class="flex items-start justify-between gap-3 px-1 pt-3.5">
                <div class="min-w-0">
                  <h3 class="truncate font-display text-[1.06rem] font-semibold tracking-tight">{{ p.name }}</h3>
                  <p class="truncate text-[0.85rem] text-[var(--muted)]">{{ p.client }}</p>
                </div>
                <p class="shrink-0 text-right text-[0.85rem]">
                  <span class="block font-semibold tabular-nums">{{ date(p.due) }}</span>
                  <span class="block text-[var(--muted)]">{{ p.category }}</span>
                </p>
              </div>
            </li>
          }
        </ul>

        <a routerLink="/app/proyectos" class="text-link mt-10 inline-flex items-center gap-1.5">
          Abrir Proyectos <app-icon [icon]="ArrowRight" [size]="16" />
        </a>
      </div>
    </section>
  `,
  styles: `
    .section {
      padding-block: clamp(56px, 7vw, 96px);
      scroll-margin-top: 56px;
      outline: none;
    }
    .filters {
      min-width: 0;
      max-width: 100%;
      overflow-x: auto;
      scrollbar-width: none;
    }
    .filters app-segmented {
      display: block;
      min-width: 440px;
    }
    .grid-list {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(min(100%, 250px), 1fr));
      gap: 28px 20px;
    }
    .tile {
      view-transition-class: tile;
    }
    /* Los nombres solo existen durante el filtrado, para no interferir con la navegación */
    .vt-on .tile {
      view-transition-name: var(--vt);
    }
    .cover {
      aspect-ratio: 16 / 10;
      border-radius: 16px;
      box-shadow: 0 0 0 1px var(--line);
    }
    .cover ::ng-deep svg {
      transition: transform 500ms var(--ease-out);
    }
    @media (hover: hover) and (pointer: fine) {
      .tile:hover .cover ::ng-deep svg {
        transform: scale(1.04);
      }
    }
  `,
})
export class ProjectsDemo {
  protected readonly ArrowRight = ArrowRight;
  private readonly settings = inject(SettingsService);
  private readonly appRef = inject(ApplicationRef);
  private readonly grid = viewChild.required<ElementRef<HTMLElement>>('grid');

  protected readonly options = [
    { value: 'todos' as Filter, label: 'Todos' },
    ...CATEGORIES.map((c) => ({ value: c as Filter, label: c })),
  ];
  private readonly sorted = [...PROJECTS].sort((a, b) => a.due.localeCompare(b.due));
  protected readonly total = PROJECTS.length;
  protected readonly filter = signal<Filter>('todos');
  protected readonly visible = computed(() => {
    const f = this.filter();
    return f === 'todos' ? this.sorted : this.sorted.filter((p) => p.category === f);
  });

  protected date(iso: string) {
    return fmt.format(new Date(iso + 'T12:00:00')).replace('.', '');
  }

  /** Cambia el filtro dentro de una View Transition: cada tarjeta se desliza a su nuevo lugar. */
  protected select(f: Filter) {
    if (f === this.filter()) return;
    const doc = document as Document & { startViewTransition?: (cb: () => void) => { finished: Promise<void> } };
    if (!doc.startViewTransition || this.settings.reducedMotion()) {
      this.filter.set(f);
      return;
    }
    const grid = this.grid().nativeElement;
    grid.classList.add('vt-on');
    const t = doc.startViewTransition(() => {
      this.filter.set(f);
      this.appRef.tick();
    });
    t.finished.finally(() => grid.classList.remove('vt-on'));
  }
}
