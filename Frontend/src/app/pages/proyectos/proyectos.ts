import { Component, computed, inject, signal } from '@angular/core';
import { LayoutGrid, List, Search, X } from 'lucide';
import { CATEGORIES, Category, Status } from '../../core/data';
import { ProjectsStore, daysUntil, formatDue } from '../../core/projects.store';
import { UiService } from '../../core/ui.service';
import { Avatars } from '../../shared/avatars';
import { Icon } from '../../shared/icon';
import { ProjectCover } from '../../shared/project-cover';
import { Segmented } from '../../shared/segmented';

type CatFilter = 'Todos' | Category;
type StatusFilter = 'Todos' | Status;
type Sort = 'entrega' | 'avance' | 'nombre';

@Component({
  selector: 'app-proyectos',
  imports: [Icon, ProjectCover, Avatars, Segmented],
  templateUrl: './proyectos.html',
  styleUrl: './proyectos.css',
})
export class Proyectos {
  protected readonly store = inject(ProjectsStore);
  private readonly ui = inject(UiService);
  protected readonly icons = { Search, X, LayoutGrid, List };
  protected readonly formatDue = formatDue;
  protected readonly daysUntil = daysUntil;

  protected readonly query = signal('');
  protected readonly cat = signal<CatFilter>('Todos');
  protected readonly status = signal<StatusFilter>('Todos');
  protected readonly sort = signal<Sort>('entrega');
  protected readonly view = signal<'grid' | 'list'>('grid');

  protected readonly catOptions = [
    { value: 'Todos' as CatFilter, label: 'Todos' },
    ...CATEGORIES.map((c) => ({ value: c as CatFilter, label: c })),
  ];
  protected readonly statuses: StatusFilter[] = ['Todos', 'En curso', 'En revisión', 'Entregado'];

  protected readonly filtered = computed(() => {
    const q = this.query()
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .trim();
    const list = this.store.projects().filter((p) => {
      if (this.cat() !== 'Todos' && p.category !== this.cat()) return false;
      if (this.status() !== 'Todos' && p.status !== this.status()) return false;
      if (!q) return true;
      const hay = (p.name + ' ' + p.client).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
      return hay.includes(q);
    });
    const s = this.sort();
    return list.sort((a, b) =>
      s === 'entrega'
        ? Number(a.status === 'Entregado') - Number(b.status === 'Entregado') || a.due.localeCompare(b.due)
        : s === 'avance' ? b.progress - a.progress : a.name.localeCompare(b.name, 'es'),
    );
  });

  protected readonly countFor = (c: CatFilter) =>
    c === 'Todos' ? this.store.projects().length : this.store.projects().filter((p) => p.category === c).length;

  protected open(id: string) {
    this.ui.openProjectId.set(id);
  }

  protected reset() {
    this.query.set('');
    this.cat.set('Todos');
    this.status.set('Todos');
  }

  protected statusTone(s: Status) {
    return s === 'Entregado' ? 'done' : s === 'En revisión' ? 'review' : 'active';
  }
}
