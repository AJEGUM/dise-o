import { Component } from '@angular/core';
import { SiteFooter } from '../site-footer';
import { SiteHeader } from '../site-header';
import { Closing } from './closing';
import { Details } from './details';
import { Hero } from './hero';
import { Inside } from './inside';
import { PaletteDemo } from './palette-demo';
import { ProjectsDemo } from './projects-demo';
import { Strip } from './strip';
import { TasksDemo } from './tasks-demo';
import { Team } from './team';

/**
 * Página pública. Orden: qué es → cómo se ve → proyectos → paletas → tareas →
 * equipo → para quién es → detalles → cierre.
 */
@Component({
  selector: 'app-landing',
  imports: [SiteHeader, SiteFooter, Hero, Inside, ProjectsDemo, PaletteDemo, TasksDemo, Team, Strip, Details, Closing],
  template: `
    <a
      href="#contenido"
      class="sr-only z-[100] rounded-lg bg-[var(--ink)] px-4 py-2 text-[var(--canvas)] focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >Saltar al contenido</a
    >
    <app-site-header />
    <main id="contenido" tabindex="-1" class="outline-none">
      <app-hero />
      <app-inside />
      <app-projects-demo />
      <app-palette-demo />
      <app-tasks-demo />
      <app-team />
      <app-strip />
      <app-details />
      <app-closing />
    </main>
    <app-site-footer />
  `,
  host: { class: 'block' },
})
export class Landing {}
