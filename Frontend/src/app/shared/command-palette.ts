import { Component, ElementRef, computed, effect, inject, signal, viewChild } from '@angular/core';
import { Router } from '@angular/router';
import { CornerDownLeft, FolderOpen, Moon, PanelLeft, Search, Sun, type IconNode } from 'lucide';
import { NAV } from '../core/nav';
import { ProjectsStore } from '../core/projects.store';
import { SettingsService } from '../core/settings.service';
import { UiService } from '../core/ui.service';
import { Icon } from './icon';

interface Command {
  id: string;
  group: 'Ir a' | 'Proyectos' | 'Acciones';
  label: string;
  hint?: string;
  icon?: IconNode;
  swatch?: string;
  run: () => void;
}

const norm = (s: string) =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');

/**
 * Paleta de comandos. Se abre con el teclado decenas de veces al día,
 * así que aparece sin animación (regla de Emil: nada de animar acciones de teclado).
 */
@Component({
  selector: 'app-command-palette',
  imports: [Icon],
  templateUrl: './command-palette.html',
  styleUrl: './command-palette.css',
})
export class CommandPalette {
  protected readonly ui = inject(UiService);
  private readonly router = inject(Router);
  private readonly store = inject(ProjectsStore);
  private readonly settings = inject(SettingsService);

  protected readonly icons = { Search, CornerDownLeft };
  protected readonly query = signal('');
  protected readonly cursor = signal(0);
  private readonly input = viewChild<ElementRef<HTMLInputElement>>('input');
  private readonly list = viewChild<ElementRef<HTMLElement>>('list');
  private returnFocus: HTMLElement | null = null;

  private readonly commands = computed<Command[]>(() => [
    ...NAV.map((n) => ({
      id: 'nav:' + n.path,
      group: 'Ir a' as const,
      label: n.label,
      hint: n.hint,
      icon: n.icon,
      run: () => this.router.navigateByUrl(n.path),
    })),
    ...this.store.projects().map((p) => ({
      id: 'p:' + p.id,
      group: 'Proyectos' as const,
      label: p.name,
      hint: `${p.client} · ${p.category}`,
      swatch: p.colors[1],
      icon: FolderOpen,
      run: () => {
        this.ui.openProjectId.set(p.id);
        this.router.navigateByUrl('/app/proyectos');
      },
    })),
    {
      id: 'a:theme',
      group: 'Acciones',
      label: this.settings.resolvedTheme() === 'dark' ? 'Cambiar a tema claro' : 'Cambiar a tema oscuro',
      icon: this.settings.resolvedTheme() === 'dark' ? Sun : Moon,
      run: () => this.settings.toggleTheme(),
    },
    {
      id: 'a:collapse',
      group: 'Acciones',
      label: this.settings.collapsed() ? 'Expandir barra lateral' : 'Colapsar barra lateral',
      icon: PanelLeft,
      run: () => this.settings.collapsed.update((v) => !v),
    },
  ]);

  protected readonly results = computed(() => {
    const q = norm(this.query().trim());
    const list = this.commands();
    if (!q) return list;
    return list.filter((c) => norm(c.label + ' ' + (c.hint ?? '')).includes(q));
  });

  protected readonly groups = computed(() => {
    const out: { name: string; items: { cmd: Command; index: number }[] }[] = [];
    this.results().forEach((cmd, index) => {
      let g = out.find((x) => x.name === cmd.group);
      if (!g) out.push((g = { name: cmd.group, items: [] }));
      g.items.push({ cmd, index });
    });
    return out;
  });

  constructor() {
    effect(() => {
      if (this.ui.paletteOpen()) {
        this.returnFocus = document.activeElement as HTMLElement | null;
        this.query.set('');
        this.cursor.set(0);
        queueMicrotask(() => this.input()?.nativeElement.focus());
      } else if (this.returnFocus) {
        this.returnFocus.focus?.();
        this.returnFocus = null;
      }
    });
    effect(() => {
      this.query();
      this.cursor.set(0);
    });
  }

  protected close() {
    this.ui.paletteOpen.set(false);
  }

  protected exec(cmd: Command) {
    this.close();
    cmd.run();
  }

  protected onKey(e: KeyboardEvent) {
    const n = this.results().length;
    if (e.key === 'Escape') {
      e.preventDefault();
      e.stopPropagation();
      this.close();
    } else if (e.key === 'ArrowDown' && n) {
      e.preventDefault();
      this.cursor.update((c) => (c + 1) % n);
      this.scrollIntoView();
    } else if (e.key === 'ArrowUp' && n) {
      e.preventDefault();
      this.cursor.update((c) => (c - 1 + n) % n);
      this.scrollIntoView();
    } else if (e.key === 'Enter') {
      const cmd = this.results()[this.cursor()];
      if (cmd) this.exec(cmd);
    }
  }

  private scrollIntoView() {
    queueMicrotask(() =>
      this.list()?.nativeElement.querySelector('[data-active="true"]')?.scrollIntoView({ block: 'nearest' }),
    );
  }
}
