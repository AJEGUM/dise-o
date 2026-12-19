import { Component, inject, input, signal } from '@angular/core';
import { ToastService } from '../../core/toast.service';

type Provider = 'Google' | 'GitHub';

/**
 * Botones de acceso con Google y GitHub. Todavía no hay OAuth: muestran la espera y avisan.
 * Para conectarlos de verdad, reemplaza `connect()` por el flujo OAuth de tu proveedor.
 */
@Component({
  selector: 'app-social-auth',
  template: `
    <div class="grid gap-2.5 sm:grid-cols-2">
      <button
        type="button"
        class="social"
        [class.busy]="busy() === 'Google'"
        [disabled]="busy() !== null"
        [attr.aria-busy]="busy() === 'Google'"
        (click)="connect('Google')"
      >
        <span class="face">
          <svg viewBox="0 0 48 48" width="18" height="18" aria-hidden="true">
            <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34.1 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z" />
            <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34.1 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
            <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-7.9l-6.5 5C9.5 39.6 16.2 44 24 44z" />
            <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z" />
          </svg>
          {{ verb() }} con Google
        </span>
        <span class="wait" aria-hidden="true"><span class="spinner"></span> Conectando…</span>
      </button>

      <button
        type="button"
        class="social"
        [class.busy]="busy() === 'GitHub'"
        [disabled]="busy() !== null"
        [attr.aria-busy]="busy() === 'GitHub'"
        (click)="connect('GitHub')"
      >
        <span class="face">
          <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="currentColor">
            <path d="M12 .5C5.7.5.5 5.7.5 12c0 5.1 3.3 9.4 7.9 10.9.6.1.8-.3.8-.6v-2.1c-3.2.7-3.9-1.5-3.9-1.5-.5-1.3-1.3-1.7-1.3-1.7-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.7-1.6-2.6-.3-5.3-1.3-5.3-5.7 0-1.3.5-2.3 1.2-3.1-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.4 11.4 0 0 1 6 0C17.3 4.6 18.3 5 18.3 5c.6 1.7.2 2.9.1 3.2.8.8 1.2 1.9 1.2 3.1 0 4.4-2.7 5.4-5.3 5.7.4.4.8 1.1.8 2.2v3.2c0 .3.2.7.8.6 4.6-1.5 7.9-5.8 7.9-10.9C23.5 5.7 18.3.5 12 .5z" />
          </svg>
          {{ verb() }} con GitHub
        </span>
        <span class="wait" aria-hidden="true"><span class="spinner"></span> Conectando…</span>
      </button>
    </div>
    <p class="sr-only" aria-live="polite">{{ busy() ? 'Conectando con ' + busy() + '…' : '' }}</p>
  `,
  styles: `
    .social {
      position: relative;
      display: grid;
      place-items: center;
      height: 2.9rem;
      padding: 0 1rem;
      border-radius: 13px;
      font-size: 0.92rem;
      font-weight: 580;
      color: var(--ink);
      background: var(--raised);
      box-shadow: inset 0 0 0 1px var(--line-strong), 0 1px 2px rgb(0 0 0 / 0.04);
      cursor: pointer;
      transition: transform 160ms var(--ease-out), background-color 150ms ease, box-shadow 150ms ease;
    }
    .social:active:not(:disabled) {
      transform: scale(0.97);
    }
    .social:disabled:not(.busy) {
      opacity: 0.55;
      cursor: default;
    }
    .social.busy {
      cursor: progress;
    }
    @media (hover: hover) and (pointer: fine) {
      .social:hover:not(:disabled) {
        background: var(--surface);
        box-shadow: inset 0 0 0 1px color-mix(in oklab, var(--ink) 28%, transparent);
      }
    }
    /* Las dos caras ocupan la misma celda: el botón no cambia de tamaño */
    .face,
    .wait {
      grid-area: 1 / 1;
      display: inline-flex;
      align-items: center;
      gap: 10px;
      white-space: nowrap;
      transition: opacity 180ms ease, filter 180ms ease, transform 220ms var(--ease-out);
    }
    .wait {
      opacity: 0;
      filter: blur(3px);
      transform: translateY(4px);
    }
    .busy .face {
      opacity: 0;
      filter: blur(3px);
      transform: translateY(-4px);
    }
    .busy .wait {
      opacity: 1;
      filter: none;
      transform: none;
    }
    .spinner {
      width: 15px;
      height: 15px;
      border-radius: 99px;
      border: 2px solid var(--line-strong);
      border-top-color: var(--ink);
      animation: spin 600ms linear infinite;
    }
    @keyframes spin {
      to {
        transform: rotate(360deg);
      }
    }
  `,
})
export class SocialAuth {
  /** "Continuar" en ambos casos es lo habitual; se puede cambiar por "Registrarte". */
  readonly verb = input('Continuar');

  private readonly toast = inject(ToastService);
  protected readonly busy = signal<Provider | null>(null);

  protected connect(p: Provider) {
    if (this.busy()) return;
    this.busy.set(p);
    setTimeout(() => {
      this.busy.set(null);
      this.toast.show(`${p} todavía no está conectado`, { description: 'Por ahora entra o regístrate con tu correo.' });
    }, 700);
  }
}
