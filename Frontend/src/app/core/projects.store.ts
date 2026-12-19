import { Injectable, computed, signal } from '@angular/core';
import { PROJECTS, Project } from './data';

@Injectable({ providedIn: 'root' })
export class ProjectsStore {
  readonly projects = signal<Project[]>(structuredClone(PROJECTS));

  readonly pinned = computed(() => this.projects().filter((p) => p.pinned));
  readonly active = computed(() => this.projects().filter((p) => p.status !== 'Entregado'));

  byId(id: string | null) {
    return this.projects().find((p) => p.id === id) ?? null;
  }

  toggleTask(projectId: string, index: number) {
    this.projects.update((list) =>
      list.map((p) => {
        if (p.id !== projectId) return p;
        const tasks = p.tasks.map((t, i) => (i === index ? { ...t, done: !t.done } : t));
        const done = tasks.filter((t) => t.done).length;
        const progress = Math.round((done / tasks.length) * 100);
        const status = progress === 100 ? 'Entregado' : p.status === 'Entregado' ? 'En curso' : p.status;
        return { ...p, tasks, progress, status };
      }),
    );
  }

  togglePin(projectId: string) {
    this.projects.update((list) =>
      list.map((p) => (p.id === projectId ? { ...p, pinned: !p.pinned } : p)),
    );
  }
}

export function daysUntil(iso: string, from = new Date()) {
  const d = new Date(iso + 'T12:00:00');
  return Math.round((d.getTime() - from.getTime()) / 86_400_000);
}

export function formatDue(iso: string) {
  return new Date(iso + 'T12:00:00').toLocaleDateString('es-CO', { day: 'numeric', month: 'short' });
}
