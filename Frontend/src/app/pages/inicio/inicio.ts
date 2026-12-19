import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ArrowRight } from 'lucide';
import { ACTIVITY, MONTH_HOURS, WEEK_HOURS, memberById } from '../../core/data';
import { ProjectsStore, daysUntil, formatDue } from '../../core/projects.store';
import { SettingsService } from '../../core/settings.service';
import { UiService } from '../../core/ui.service';
import { Avatars } from '../../shared/avatars';
import { CountUp } from '../../shared/count-up';
import { Icon } from '../../shared/icon';
import { ProjectCover } from '../../shared/project-cover';
import { Segmented } from '../../shared/segmented';

type Range = 'semana' | 'mes';

@Component({
  selector: 'app-inicio',
  imports: [RouterLink, Icon, Avatars, ProjectCover, Segmented, CountUp],
  templateUrl: './inicio.html',
  styleUrl: './inicio.css',
})
export class Inicio {
  protected readonly settings = inject(SettingsService);
  protected readonly store = inject(ProjectsStore);
  private readonly ui = inject(UiService);
  protected readonly ArrowRight = ArrowRight;
  protected readonly memberById = memberById;
  protected readonly formatDue = formatDue;
  protected readonly activity = ACTIVITY;

  protected readonly greeting = (() => {
    const h = new Date().getHours();
    return h < 12 ? 'Buenos días' : h < 19 ? 'Buenas tardes' : 'Buenas noches';
  })();
  protected readonly firstName = computed(() => this.settings.name().split(' ')[0]);

  protected readonly range = signal<Range>('semana');
  protected readonly rangeOptions = [
    { value: 'semana' as Range, label: 'Semana' },
    { value: 'mes' as Range, label: 'Mes' },
  ];
  protected readonly series = computed(() => (this.range() === 'semana' ? WEEK_HOURS : MONTH_HOURS));
  protected readonly maxValue = computed(() => Math.max(...this.series().map((d) => d.value)) * 1.12);
  protected readonly total = computed(() => this.series().reduce((a, b) => a + b.value, 0));
  protected readonly peak = computed(() => this.series().reduce((a, b) => (b.value > a.value ? b : a)));
  protected readonly hovered = signal<number | null>(null);

  protected readonly upcoming = computed(() =>
    this.store
      .active()
      .slice()
      .sort((a, b) => a.due.localeCompare(b.due))
      .slice(0, 4)
      .map((p) => ({ ...p, days: daysUntil(p.due) })),
  );

  protected readonly stats = computed(() => {
    const active = this.store.active();
    const avg = Math.round(active.reduce((a, p) => a + p.progress, 0) / Math.max(active.length, 1));
    const review = this.store.projects().filter((p) => p.status === 'En revisión').length;
    const soon = active.filter((p) => daysUntil(p.due) <= 30).length;
    return [
      { label: 'Proyectos activos', value: active.length, unit: '' },
      { label: 'En revisión', value: review, unit: '' },
      { label: 'Entregas en 30 días', value: soon, unit: '' },
      { label: 'Avance promedio', value: avg, unit: '%' },
    ];
  });

  protected open(id: string) {
    this.ui.openProjectId.set(id);
  }

  protected daysLong(d: number) {
    if (d < 0) return `vencida hace ${-d} días`;
    if (d === 0) return 'para hoy';
    if (d === 1) return 'para mañana';
    return `en\u00a0${d}\u00a0días`;
  }

  protected daysText(d: number) {
    if (d < 0) return `hace ${-d} d`;
    if (d === 0) return 'hoy';
    if (d === 1) return 'mañana';
    return `en ${d} d`;
  }
}
