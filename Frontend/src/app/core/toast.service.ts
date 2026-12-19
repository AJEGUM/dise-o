import { Injectable, signal } from '@angular/core';

export interface Toast {
  id: number;
  title: string;
  description?: string;
  swatch?: string;
  leaving?: boolean;
}

@Injectable({ providedIn: 'root' })
export class ToastService {
  readonly toasts = signal<Toast[]>([]);
  private seq = 0;
  private timers = new Map<number, { remaining: number; started: number; handle?: ReturnType<typeof setTimeout> }>();
  private paused = false;

  constructor() {
    // Pausa los temporizadores si la pestaña está oculta (principio de Sonner)
    if (typeof document !== 'undefined') {
      document.addEventListener('visibilitychange', () =>
        document.hidden ? this.pause() : this.resume(),
      );
    }
  }

  show(title: string, opts: Omit<Toast, 'id' | 'title'> = {}) {
    const id = ++this.seq;
    this.toasts.update((list) => [...list.slice(-3), { id, title, ...opts }]);
    this.timers.set(id, { remaining: 3600, started: Date.now() });
    if (!this.paused) this.arm(id);
  }

  dismiss(id: number) {
    const t = this.timers.get(id);
    if (t?.handle) clearTimeout(t.handle);
    this.timers.delete(id);
    this.toasts.update((list) => list.map((x) => (x.id === id ? { ...x, leaving: true } : x)));
    setTimeout(() => this.toasts.update((list) => list.filter((x) => x.id !== id)), 220);
  }

  pause() {
    this.paused = true;
    for (const t of this.timers.values()) {
      if (t.handle) clearTimeout(t.handle);
      t.remaining -= Date.now() - t.started;
      t.handle = undefined;
    }
  }

  resume() {
    this.paused = false;
    for (const id of this.timers.keys()) this.arm(id);
  }

  private arm(id: number) {
    const t = this.timers.get(id);
    if (!t) return;
    t.started = Date.now();
    t.handle = setTimeout(() => this.dismiss(id), Math.max(t.remaining, 600));
  }
}
