import { Injectable, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router } from '@angular/router';
import { filter, map } from 'rxjs';
import { NAV } from './nav';

@Injectable({ providedIn: 'root' })
export class RouteState {
  private readonly router = inject(Router);

  readonly url = toSignal(
    this.router.events.pipe(
      filter((e): e is NavigationEnd => e instanceof NavigationEnd),
      map((e) => e.urlAfterRedirects),
    ),
    { initialValue: this.router.url },
  );

  readonly path = computed(() => this.url().split(/[?#]/)[0] || '/');

  readonly activeIndex = computed(() => {
    const p = this.path();
    const i = NAV.findIndex((n) => (n.path === '/app' ? p === '/app' : p.startsWith(n.path)));
    return i;
  });

  readonly title = computed(() => NAV[this.activeIndex()]?.label ?? 'Diseño');
}
