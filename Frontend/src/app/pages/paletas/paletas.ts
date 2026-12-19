import { Component, computed, effect, inject, signal } from '@angular/core';
import { Check, Copy, Lock, LockOpen, Shuffle, Trash2, Bookmark } from 'lucide';
import { Harmony, contrast, generatePalette, readableOn } from '../../core/color';
import { ToastService } from '../../core/toast.service';
import { Icon } from '../../shared/icon';
import { Segmented } from '../../shared/segmented';

interface Saved {
  id: number;
  colors: string[];
}

const KEY = 'diseno.palettes.v1';
const START = ['#1f2a24', '#2f5d4a', '#d4502a', '#e9b872', '#f4efe4'];

function load(): Saved[] {
  try {
    return JSON.parse(localStorage.getItem(KEY) ?? '[]');
  } catch {
    return [];
  }
}

@Component({
  selector: 'app-paletas',
  imports: [Icon, Segmented],
  templateUrl: './paletas.html',
  styleUrl: './paletas.css',
  host: { '(document:keydown)': 'onKey($event)' },
})
export class Paletas {
  private readonly toast = inject(ToastService);
  protected readonly icons = { Shuffle, Lock, LockOpen, Copy, Check, Trash2, Bookmark };
  protected readonly readableOn = readableOn;

  protected readonly colors = signal<string[]>(START);
  protected readonly locked = signal<boolean[]>([false, false, false, false, false]);
  protected readonly mode = signal<Harmony>('analoga');
  protected readonly modes = [
    { value: 'analoga' as Harmony, label: 'Análoga' },
    { value: 'complementaria' as Harmony, label: 'Complementaria' },
    { value: 'triada' as Harmony, label: 'Tríada' },
    { value: 'monocroma' as Harmony, label: 'Monocroma' },
  ];
  protected readonly copied = signal<number | null>(null);

  /* Contraste */
  protected readonly fg = signal(0);
  protected readonly bg = signal(4);
  protected readonly ratio = computed(() => contrast(this.colors()[this.fg()], this.colors()[this.bg()]));
  protected readonly checks = computed(() => {
    const r = this.ratio();
    return [
      { label: 'AA texto normal', need: 4.5, ok: r >= 4.5 },
      { label: 'AA texto grande', need: 3, ok: r >= 3 },
      { label: 'AAA texto normal', need: 7, ok: r >= 7 },
    ];
  });

  /* Guardadas */
  protected readonly saved = signal<Saved[]>(load());
  protected readonly holding = signal<number | null>(null);
  private holdTimer?: ReturnType<typeof setTimeout>;

  constructor() {
    effect(() => {
      try {
        localStorage.setItem(KEY, JSON.stringify(this.saved()));
      } catch {
        /* sin almacenamiento */
      }
    });
  }

  protected generate() {
    const next = generatePalette(this.mode());
    const lock = this.locked();
    this.colors.update((cur) => cur.map((c, i) => (lock[i] ? c : next[i])));
  }

  protected toggleLock(i: number) {
    this.locked.update((l) => l.map((v, j) => (j === i ? !v : v)));
  }

  protected async copy(i: number) {
    const hex = this.colors()[i].toUpperCase();
    try {
      await navigator.clipboard.writeText(hex);
    } catch {
      /* el portapapeles puede no estar disponible; igual mostramos el valor */
    }
    this.copied.set(i);
    setTimeout(() => this.copied() === i && this.copied.set(null), 1400);
    this.toast.show(`Copiado ${hex}`, { swatch: hex });
  }

  protected save() {
    const colors = this.colors();
    if (this.saved().some((s) => s.colors.join() === colors.join())) {
      this.toast.show('Esa paleta ya está guardada');
      return;
    }
    this.saved.update((list) => [{ id: Date.now(), colors: [...colors] }, ...list].slice(0, 12));
    this.toast.show('Paleta guardada', { swatch: `linear-gradient(90deg, ${colors.join(',')})` });
  }

  protected loadSaved(s: Saved) {
    this.colors.set([...s.colors]);
  }

  /* Mantener presionado para borrar: lento al decidir, rápido al soltar */
  protected holdStart(id: number, e?: Event) {
    e?.preventDefault();
    this.holding.set(id);
    clearTimeout(this.holdTimer);
    this.holdTimer = setTimeout(() => {
      this.saved.update((l) => l.filter((s) => s.id !== id));
      this.holding.set(null);
      this.toast.show('Paleta borrada');
    }, 1100);
  }

  protected holdEnd() {
    clearTimeout(this.holdTimer);
    this.holding.set(null);
  }

  protected onKey(e: KeyboardEvent) {
    const t = e.target as HTMLElement;
    if (e.code !== 'Space' || e.repeat || t.closest('input, textarea, select, button, a, [role="dialog"]')) return;
    e.preventDefault();
    this.generate();
  }
}
