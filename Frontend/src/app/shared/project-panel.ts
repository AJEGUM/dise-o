import { Component, ElementRef, computed, effect, inject, linkedSignal, viewChild } from '@angular/core';
import { CalendarDays, Check, Pin, PinOff, X } from 'lucide';
import { memberById } from '../core/data';
import { ProjectsStore, daysUntil, formatDue } from '../core/projects.store';
import { ToastService } from '../core/toast.service';
import { UiService } from '../core/ui.service';
import { Avatars } from './avatars';
import { Icon } from './icon';
import { ProjectCover } from './project-cover';

@Component({
  selector: 'app-project-panel',
  imports: [Icon, ProjectCover, Avatars],
  templateUrl: './project-panel.html',
  styleUrl: './project-panel.css',
  host: { '(document:keydown.escape)': 'close()' },
})
export class ProjectPanel {
  protected readonly ui = inject(UiService);
  protected readonly store = inject(ProjectsStore);
  private readonly toast = inject(ToastService);
  protected readonly icons = { X, Check, Pin, PinOff, CalendarDays };
  protected readonly memberById = memberById;
  protected readonly formatDue = formatDue;

  private readonly sheet = viewChild.required<ElementRef<HTMLElement>>('sheet');
  private readonly closeBtn = viewChild<ElementRef<HTMLButtonElement>>('closeBtn');

  /** Conserva el último proyecto mientras el panel se cierra, para que la salida no quede vacía. */
  private readonly lastId = linkedSignal<string | null, string | null>({
    source: this.ui.openProjectId,
    computation: (id, prev) => id ?? prev?.value ?? null,
  });
  protected readonly project = computed(() => this.store.byId(this.lastId()));
  protected readonly open = computed(() => this.ui.openProjectId() !== null);
  protected readonly days = computed(() => (this.project() ? daysUntil(this.project()!.due) : 0));

  constructor() {
    effect(() => {
      if (this.open()) setTimeout(() => this.closeBtn()?.nativeElement.focus({ preventScroll: true }), 60);
    });
  }

  close() {
    if (this.open()) this.ui.openProjectId.set(null);
  }

  protected togglePin() {
    const p = this.project();
    if (!p) return;
    this.store.togglePin(p.id);
    this.toast.show(p.pinned ? 'Quitado de fijados' : 'Fijado en la barra lateral', { swatch: p.colors[1] });
  }

  protected dueLabel() {
    const d = this.days();
    if (this.project()?.status === 'Entregado') return 'Entregado';
    if (d < 0) return `Venció hace ${-d} días`;
    if (d === 0) return 'Vence hoy';
    if (d === 1) return 'Vence mañana';
    return `Faltan ${d} días`;
  }

  /* ---------- Arrastrar hacia abajo para cerrar (hoja inferior en móvil) ---------- */
  private drag: { y: number; t: number; id: number; dy: number } | null = null;

  protected dragStart(e: PointerEvent) {
    if (window.matchMedia('(min-width: 640px)').matches || this.drag) return;
    this.drag = { y: e.clientY, t: performance.now(), id: e.pointerId, dy: 0 };
    const el = this.sheet().nativeElement;
    el.setPointerCapture(e.pointerId);
    el.style.transition = 'none';
  }

  protected dragMove(e: PointerEvent) {
    const d = this.drag;
    if (!d || e.pointerId !== d.id) return;
    const raw = e.clientY - d.y;
    // Hacia arriba: fricción creciente en vez de un tope
    d.dy = raw > 0 ? raw : -Math.sqrt(-raw) * 3;
    this.sheet().nativeElement.style.transform = `translateY(${d.dy}px)`;
  }

  protected dragEnd() {
    const d = this.drag;
    this.drag = null;
    if (!d) return;
    const el = this.sheet().nativeElement;
    el.style.transition = '';
    el.style.transform = '';
    const velocity = Math.abs(d.dy) / (performance.now() - d.t);
    if (d.dy > 120 || (d.dy > 0 && velocity > 0.11)) this.close();
  }
}
