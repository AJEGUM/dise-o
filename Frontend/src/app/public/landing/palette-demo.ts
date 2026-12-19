import { NgOptimizedImage } from '@angular/common';
import { Component, computed, signal } from '@angular/core';
import { Lock, LockOpen, Shuffle } from 'lucide';
import { Harmony, contrast, generatePalette, readableOn } from '../../core/color';
import { Icon } from '../../shared/icon';
import { Reveal } from '../../shared/reveal';
import { Segmented } from '../../shared/segmented';

const START = ['#3b2418', '#8a4b2a', '#d4502a', '#e9b872', '#f4efe4'];

/** Generador de paletas en miniatura: el mismo algoritmo que la página Paletas. */
@Component({
  selector: 'app-palette-demo',
  imports: [NgOptimizedImage, Icon, Reveal, Segmented],
  template: `
    <section id="paletas" tabindex="-1" class="section" aria-labelledby="paletas-t">
      <div class="wrap layout">
        <figure class="photo reveal-clip" appReveal>
          <img
            ngSrc="media/escritorio-muestras.webp"
            fill
            alt="Escritorio de diseño con tarjetas de muestras de color, lápices y un teclado."
          />
          <figcaption>Foto: Andy Brown · Unsplash</figcaption>
        </figure>

        <div class="content">
          <h2 id="paletas-t" class="h-section reveal" appReveal>Paletas con el contraste a la vista</h2>
          <p class="lede reveal mt-5" appReveal style="--d: 90ms">
            Genera combinaciones análogas, complementarias, en tríada o monocromas. Bloquea los tonos que te gustan y
            revisa si el texto se va a leer bien.
          </p>

          <div class="tool reveal" appReveal style="--d: 170ms">
            <div class="swatches" role="group" aria-label="Paleta generada">
              @for (c of colors(); track $index; let i = $index) {
                <button
                  type="button"
                  class="sw"
                  [style.background]="c"
                  [style.color]="readableOn(c)"
                  [style.--i]="i"
                  [attr.aria-pressed]="locked()[i]"
                  [attr.aria-label]="(locked()[i] ? 'Desbloquear ' : 'Bloquear ') + c"
                  (click)="toggleLock(i)"
                >
                  <app-icon class="lock" [class.on]="locked()[i]" [icon]="locked()[i] ? icons.Lock : icons.LockOpen" [size]="15" />
                  <span class="hex">{{ c }}</span>
                </button>
              }
            </div>

            <div class="mt-4 flex flex-wrap items-center gap-3">
              <div class="harm"><app-segmented [options]="modes" [(value)]="mode" label="Armonía" /></div>
              <button type="button" class="btn btn-primary" (click)="shuffle()">
                <app-icon class="spin" [style.transform]="'rotate(' + turns() * 180 + 'deg)'" [icon]="icons.Shuffle" [size]="16" />
                Generar otra
              </button>
            </div>

            <p class="mt-4 flex flex-wrap items-center gap-2 text-sm text-[var(--ink-soft)]" aria-live="polite">
              <span class="pair" aria-hidden="true">
                <span [style.background]="colors()[4]" [style.color]="colors()[0]">Aa</span>
              </span>
              Contraste del más oscuro sobre el más claro:
              <strong class="tabular-nums text-[var(--ink)]">{{ ratio().toFixed(1) }}:1</strong>
              <span class="badge" [class.ok]="ratio() >= 4.5">{{ ratio() >= 4.5 ? 'Pasa AA' : 'No pasa AA' }}</span>
            </p>
            <p class="mt-2 text-[0.82rem] text-[var(--muted)]">Toca un color para bloquearlo.</p>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: `
    .section {
      padding-block: clamp(56px, 8vw, 120px);
      scroll-margin-top: 56px;
      outline: none;
    }
    .layout {
      display: grid;
      gap: clamp(32px, 5vw, 72px);
      align-items: center;
    }
    @media (min-width: 1024px) {
      .layout {
        grid-template-columns: minmax(0, 5fr) minmax(0, 6fr);
      }
    }
    .photo {
      position: relative;
      overflow: hidden;
      border-radius: 28px;
      aspect-ratio: 4 / 5;
      max-height: 78svh;
    }
    .photo img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
    figcaption {
      position: absolute;
      left: 14px;
      bottom: 14px;
      padding: 4px 10px;
      border-radius: 99px;
      font-size: 0.75rem;
      color: #fff;
      background: rgb(0 0 0 / 0.5);
      backdrop-filter: blur(6px);
    }
    .tool {
      margin-top: 32px;
      padding: 14px;
      border-radius: 22px;
      background: var(--raised);
      box-shadow: var(--shadow-card), 0 0 0 1px var(--line);
    }
    .swatches {
      display: grid;
      grid-template-columns: repeat(5, minmax(0, 1fr));
      gap: 6px;
      height: clamp(150px, 20vw, 210px);
    }
    .sw {
      position: relative;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      align-items: flex-start;
      padding: 10px;
      border-radius: 14px;
      text-align: left;
      cursor: pointer;
      box-shadow: inset 0 0 0 1px rgb(0 0 0 / 0.06);
      /* Cambio de color escalonado; el retraso cambia por posición */
      transition: background-color 480ms ease, color 300ms ease, transform 160ms var(--ease-out);
      transition-delay: calc(var(--i) * 45ms), calc(var(--i) * 45ms), 0ms;
    }
    .sw:active {
      transform: scale(0.97);
    }
    .lock {
      opacity: 0.45;
      transition: opacity 150ms ease;
    }
    .lock.on {
      opacity: 1;
    }
    @media (hover: hover) and (pointer: fine) {
      .sw:hover .lock {
        opacity: 1;
      }
    }
    .hex {
      font-family: ui-monospace, 'SF Mono', Menlo, Consolas, monospace;
      font-size: 0.74rem;
      font-weight: 600;
      letter-spacing: -0.01em;
    }
    @media (max-width: 520px) {
      .hex {
        writing-mode: vertical-rl;
        transform: rotate(180deg);
      }
    }
    /* En pantallas angostas el control se desplaza de lado en vez de encimar las etiquetas */
    .harm {
      min-width: 0;
      max-width: 100%;
      overflow-x: auto;
      scrollbar-width: none;
    }
    .harm app-segmented {
      display: block;
      min-width: 470px;
    }
    .spin {
      transition: transform 420ms var(--ease-in-out);
    }
    .pair span {
      display: inline-grid;
      place-items: center;
      width: 30px;
      height: 30px;
      border-radius: 9px;
      font-weight: 700;
      font-size: 0.8rem;
      box-shadow: inset 0 0 0 1px var(--line-strong);
      transition: background-color 480ms ease, color 480ms ease;
    }
    .badge {
      padding: 2px 9px;
      border-radius: 99px;
      font-size: 0.78rem;
      font-weight: 600;
      color: #8a2c14;
      background: #fbe3da;
    }
    .badge.ok {
      color: #1d5a3f;
      background: #dcefe4;
    }
  `,
})
export class PaletteDemo {
  protected readonly icons = { Lock, LockOpen, Shuffle };
  protected readonly readableOn = readableOn;
  protected readonly colors = signal(START);
  protected readonly locked = signal([false, false, true, false, false]);
  protected readonly mode = signal<Harmony>('analoga');
  protected readonly turns = signal(0);
  protected readonly modes = [
    { value: 'analoga' as Harmony, label: 'Análoga' },
    { value: 'complementaria' as Harmony, label: 'Complementaria' },
    { value: 'triada' as Harmony, label: 'Tríada' },
    { value: 'monocroma' as Harmony, label: 'Monocroma' },
  ];
  protected readonly ratio = computed(() => contrast(this.colors()[0], this.colors()[4]));

  protected shuffle() {
    const next = generatePalette(this.mode());
    const lock = this.locked();
    this.colors.update((cur) => cur.map((c, i) => (lock[i] ? c : next[i])));
    this.turns.update((t) => t + 1);
  }

  protected toggleLock(i: number) {
    this.locked.update((l) => l.map((v, k) => (k === i ? !v : v)));
  }
}
