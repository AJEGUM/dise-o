import {
  Component,
  DestroyRef,
  ElementRef,
  afterNextRender,
  effect,
  inject,
  input,
  signal,
  viewChild,
} from '@angular/core';
import { Pause, Play } from 'lucide';
import { SettingsService } from '../core/settings.service';
import { Icon } from './icon';

/**
 * Video decorativo en bucle, sin sonido.
 * - Solo se reproduce mientras está en pantalla (ahorra batería y datos).
 * - Con movimiento reducido no arranca solo: se queda en el póster.
 * - Siempre tiene un botón para pausarlo (WCAG 2.2.2).
 */
@Component({
  selector: 'app-loop-video',
  imports: [Icon],
  template: `
    <video
      #video
      [src]="src()"
      [poster]="poster()"
      [attr.preload]="eager() ? 'auto' : 'none'"
      muted
      loop
      playsinline
      disablepictureinpicture
      aria-hidden="true"
      tabindex="-1"
    ></video>
    <button
      type="button"
      class="vbtn"
      [class.light]="tone() === 'light'"
      (click)="toggle()"
      [attr.aria-label]="playing() ? 'Pausar ' + label() : 'Reproducir ' + label()"
    >
      <span class="ico" [attr.data-playing]="playing()">
        <app-icon class="i-pause" [icon]="icons.Pause" [size]="14" [stroke]="2.2" />
        <app-icon class="i-play" [icon]="icons.Play" [size]="14" [stroke]="2.2" />
      </span>
    </button>
  `,
  styles: `
    :host {
      position: relative;
      display: block;
      overflow: hidden;
      background: #1a120e;
    }
    video {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
    .vbtn {
      position: absolute;
      right: 14px;
      bottom: 14px;
      z-index: 2;
      display: grid;
      place-items: center;
      width: 36px;
      height: 36px;
      border-radius: 999px;
      color: #fff;
      background: rgb(15 12 10 / 0.42);
      box-shadow: inset 0 0 0 1px rgb(255 255 255 / 0.18);
      backdrop-filter: blur(8px);
      cursor: pointer;
      transition: transform 160ms var(--ease-out), background-color 150ms ease;
    }
    .vbtn.light {
      color: #17181c;
      background: rgb(255 255 255 / 0.62);
      box-shadow: inset 0 0 0 1px rgb(0 0 0 / 0.08);
    }
    .vbtn:active {
      transform: scale(0.94);
    }
    @media (hover: hover) and (pointer: fine) {
      .vbtn:hover {
        background: rgb(15 12 10 / 0.6);
      }
      .vbtn.light:hover {
        background: rgb(255 255 255 / 0.82);
      }
    }
    /* Cruce con desenfoque entre los dos iconos */
    .ico {
      position: relative;
      width: 14px;
      height: 14px;
    }
    .ico app-icon {
      position: absolute;
      inset: 0;
      transition: opacity 160ms ease, transform 200ms var(--ease-out), filter 160ms ease;
    }
    .ico[data-playing='true'] .i-play,
    .ico[data-playing='false'] .i-pause {
      opacity: 0;
      transform: scale(0.6);
      filter: blur(2px);
    }
  `,
})
export class LoopVideo {
  readonly src = input.required<string>();
  readonly poster = input.required<string>();
  /** Nombre del video para el botón: "Pausar {label}". */
  readonly label = input('video de fondo');
  /** Precargar (solo para el video de la portada). */
  readonly eager = input(false);
  /** Color del botón según el fondo del video. */
  readonly tone = input<'dark' | 'light'>('dark');

  protected readonly icons = { Pause, Play };
  protected readonly playing = signal(false);

  private readonly settings = inject(SettingsService);
  private readonly video = viewChild.required<ElementRef<HTMLVideoElement>>('video');
  private readonly visible = signal(false);
  /**
   * 'auto': se reproduce en pantalla salvo con movimiento reducido.
   * 'play' / 'pause': lo decidió la persona con el botón y lo respetamos.
   */
  private readonly intent = signal<'auto' | 'play' | 'pause'>('auto');

  constructor() {
    const destroyRef = inject(DestroyRef);
    const host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;

    afterNextRender(() => {
      const v = this.video().nativeElement;
      v.muted = true; // requisito de reproducción automática
      v.addEventListener('play', () => this.playing.set(true));
      v.addEventListener('pause', () => this.playing.set(false));

      if (typeof IntersectionObserver === 'undefined') {
        this.visible.set(true);
        return;
      }
      const io = new IntersectionObserver(([e]) => this.visible.set(e.isIntersecting), {
        rootMargin: '120px 0px',
      });
      io.observe(host);
      destroyRef.onDestroy(() => io.disconnect());
    });

    effect(() => {
      const intent = this.intent();
      const shouldPlay =
        this.visible() && (intent === 'play' || (intent === 'auto' && !this.settings.reducedMotion()));
      const v = this.video().nativeElement;
      if (shouldPlay) {
        if (v.preload === 'none') v.preload = 'auto';
        v.play().catch(() => this.playing.set(false));
      } else if (!v.paused) {
        v.pause();
      }
    });
  }

  protected toggle() {
    this.intent.set(this.playing() ? 'pause' : 'play');
  }
}
