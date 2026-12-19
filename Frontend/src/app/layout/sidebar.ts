import { Component, ElementRef, computed, effect, inject, signal, viewChild } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import {
  ChevronsLeft,
  ChevronsUpDown,
  Keyboard,
  LogOut,
  Moon,
  Search,
  Sun,
  UserRound,
  X,
} from 'lucide';
import { AuthService } from '../core/auth.service';
import { NAV } from '../core/nav';
import { ProjectsStore } from '../core/projects.store';
import { RouteState } from '../core/route-state';
import { SettingsService } from '../core/settings.service';
import { ToastService } from '../core/toast.service';
import { UiService } from '../core/ui.service';
import { Icon } from '../shared/icon';

const ITEM = 44; // alto de cada enlace (40) + separación (4)

@Component({
  selector: 'app-sidebar',
  imports: [RouterLink, Icon],
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.css',
  host: {
    '(document:keydown.escape)': 'onEscape()',
    '(document:pointerdown)': 'onDocPointer($event)',
  },
})
export class Sidebar {
  protected readonly settings = inject(SettingsService);
  protected readonly ui = inject(UiService);
  protected readonly route = inject(RouteState);
  protected readonly store = inject(ProjectsStore);
  private readonly toast = inject(ToastService);
  private readonly router = inject(Router);
  private readonly auth = inject(AuthService);

  protected readonly nav = NAV;
  protected readonly icons = { ChevronsLeft, ChevronsUpDown, Search, Sun, Moon, X, UserRound, Keyboard, LogOut };
  protected readonly isMac = typeof navigator !== 'undefined' && /Mac|iPhone|iPad/.test(navigator.platform);

  private readonly panel = viewChild.required<ElementRef<HTMLElement>>('panel');
  private readonly menuWrap = viewChild<ElementRef<HTMLElement>>('menuWrap');

  /** En escritorio puede estar colapsada; en móvil siempre se muestra completa dentro del cajón. */
  protected readonly collapsed = computed(() => this.settings.collapsed() && !this.ui.mobileNavOpen());

  protected readonly pillY = computed(() => Math.max(this.route.activeIndex(), 0) * ITEM);
  protected readonly activeCount = computed(() => this.store.active().length);

  protected readonly userMenu = signal(false);

  /* ---------- Tooltips: retraso la primera vez, instantáneos después ---------- */
  protected readonly tip = signal<string | null>(null);
  protected readonly tipInstant = signal(false);
  private tipTimer?: ReturnType<typeof setTimeout>;
  private warmTimer?: ReturnType<typeof setTimeout>;
  private warm = false;

  constructor() {
    // Bloquea el scroll del documento con el cajón móvil abierto
    effect(() => {
      document.body.style.overflow = this.ui.mobileNavOpen() ? 'hidden' : '';
    });
    // Al cambiar de ruta, cerrar el cajón móvil y el menú de usuario
    effect(() => {
      this.route.url();
      this.ui.mobileNavOpen.set(false);
      this.userMenu.set(false);
    });
  }

  protected tipEnter(key: string) {
    if (!this.collapsed()) return;
    clearTimeout(this.tipTimer);
    clearTimeout(this.warmTimer);
    if (this.warm) {
      this.tipInstant.set(true);
      this.tip.set(key);
    } else {
      this.tipTimer = setTimeout(() => {
        this.tipInstant.set(false);
        this.tip.set(key);
        this.warm = true;
      }, 420);
    }
  }

  protected tipLeave() {
    clearTimeout(this.tipTimer);
    this.tip.set(null);
    this.warmTimer = setTimeout(() => (this.warm = false), 320);
  }

  protected toggleCollapsed() {
    this.tip.set(null);
    this.settings.collapsed.update((v) => !v);
  }

  protected openPalette() {
    this.ui.paletteOpen.set(true);
  }

  protected openProject(id: string) {
    this.ui.openProjectId.set(id);
    this.router.navigate(['/app/proyectos']);
  }

  protected onEscape() {
    if (this.userMenu()) this.userMenu.set(false);
    else if (this.ui.mobileNavOpen()) this.ui.mobileNavOpen.set(false);
  }

  protected onDocPointer(e: PointerEvent) {
    if (!this.userMenu()) return;
    const wrap = this.menuWrap()?.nativeElement;
    if (wrap && !wrap.contains(e.target as Node)) this.userMenu.set(false);
  }

  protected logout() {
    this.userMenu.set(false);
    this.auth.logout();
    this.router.navigateByUrl('/entrar');
    this.toast.show('Sesión cerrada', { description: 'Vuelve cuando quieras.' });
  }

  protected shortcuts() {
    this.userMenu.set(false);
    this.toast.show('Atajos de teclado', { description: `${this.isMac ? '⌘' : 'Ctrl'} K abre la búsqueda · Esc cierra paneles` });
  }

  /* ---------- Deslizar para cerrar el cajón móvil ---------- */
  private drag: { x: number; y: number; t: number; id: number; active: boolean; dx: number } | null = null;

  protected onPointerDown(e: PointerEvent) {
    if (!this.ui.mobileNavOpen() || this.drag) return; // ignora un segundo dedo
    this.drag = { x: e.clientX, y: e.clientY, t: performance.now(), id: e.pointerId, active: false, dx: 0 };
  }

  protected onPointerMove(e: PointerEvent) {
    const d = this.drag;
    if (!d || e.pointerId !== d.id) return;
    const dx = e.clientX - d.x;
    const dy = e.clientY - d.y;
    if (!d.active) {
      if (Math.abs(dx) < 8 || Math.abs(dx) < Math.abs(dy)) return;
      d.active = true;
      this.panel().nativeElement.setPointerCapture(e.pointerId);
      this.panel().nativeElement.style.transition = 'none';
    }
    // Hacia la derecha hay fricción en lugar de un tope duro
    d.dx = dx < 0 ? dx : dx * 0.15;
    this.panel().nativeElement.style.transform = `translateX(${d.dx}px)`;
  }

  protected onPointerUp(e: PointerEvent) {
    const d = this.drag;
    this.drag = null;
    if (!d || !d.active) return;
    const el = this.panel().nativeElement;
    el.style.transition = '';
    el.style.transform = '';
    const velocity = Math.abs(d.dx) / (performance.now() - d.t);
    if (d.dx < -90 || (d.dx < 0 && velocity > 0.11)) this.ui.mobileNavOpen.set(false);
    try {
      el.releasePointerCapture(e.pointerId);
    } catch {
      /* ya liberado */
    }
  }
}
