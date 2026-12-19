import { Component, inject } from '@angular/core';
import { X } from 'lucide';
import { ToastService } from '../core/toast.service';
import { Icon } from './icon';

@Component({
  selector: 'app-toaster',
  imports: [Icon],
  template: `
    <ol
      class="pointer-events-none fixed bottom-4 left-4 right-4 z-[90] flex flex-col items-center gap-2 sm:left-auto sm:right-6 sm:items-end"
      aria-live="polite"
      (mouseenter)="toasts.pause()"
      (mouseleave)="toasts.resume()"
    >
      @for (t of toasts.toasts(); track t.id) {
        <li class="toast pointer-events-auto" [class.leaving]="t.leaving" role="status">
          @if (t.swatch) {
            <span class="size-8 shrink-0 rounded-lg shadow-[inset_0_0_0_1px_rgb(0_0_0/0.1)]" [style.background]="t.swatch"></span>
          }
          <div class="min-w-0 flex-1">
            <p class="text-sm font-semibold">{{ t.title }}</p>
            @if (t.description) {
              <p class="mt-0.5 text-[0.82rem] text-[var(--muted)]">{{ t.description }}</p>
            }
          </div>
          <button type="button" class="close" (click)="toasts.dismiss(t.id)" aria-label="Cerrar aviso">
            <app-icon [icon]="X" [size]="14" />
          </button>
        </li>
      }
    </ol>
  `,
  styles: `
    .toast {
      display: flex;
      align-items: center;
      gap: 12px;
      width: min(100%, 360px);
      padding: 12px 12px 12px 14px;
      border-radius: 14px;
      background: var(--raised);
      color: var(--ink);
      box-shadow: var(--shadow-pop);
      /* Sonner: un poco más lento y con ease para que se sienta elegante */
      animation: toast-in 400ms ease both;
      transition: opacity 200ms var(--ease-out), transform 200ms var(--ease-out);
    }
    .toast.leaving {
      opacity: 0;
      transform: translateY(8px) scale(0.98);
    }
    @keyframes toast-in {
      from {
        opacity: 0;
        transform: translateY(100%);
      }
    }
    .close {
      display: grid;
      place-items: center;
      width: 26px;
      height: 26px;
      border-radius: 8px;
      color: var(--muted);
      cursor: pointer;
    }
    .close:hover {
      background: var(--line);
      color: var(--ink);
    }
    @media (prefers-reduced-motion: reduce) {
      .toast {
        animation-name: fade-only;
      }
      @keyframes fade-only {
        from { opacity: 0; }
      }
    }
  `,
})
export class Toaster {
  protected readonly toasts = inject(ToastService);
  protected readonly X = X;
}
