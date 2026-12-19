import { Component, computed, inject, signal } from '@angular/core';
import { ACCENTS, SettingsService, ThemeMode } from '../../core/settings.service';
import { Reveal } from '../../shared/reveal';
import { Segmented } from '../../shared/segmented';
import { Switch } from '../../shared/switch';

/** Ajustes reales de la app que se pueden probar aquí mismo. */
@Component({
  selector: 'app-details',
  imports: [Reveal, Segmented, Switch],
  template: `
    <section class="section" aria-labelledby="detalles-t">
      <div class="wrap">
        <div class="panel">
          <div class="max-w-2xl">
            <h2 id="detalles-t" class="h-section reveal" appReveal>Pensada para usarse todo el día</h2>
            <p class="lede reveal mt-5" appReveal style="--d: 90ms">
              Son los mismos ajustes de la app. Pruébalos: cambian esta página ahora mismo y se recuerdan en este
              navegador.
            </p>
          </div>

          <div class="grid-d">
            <div class="item reveal" appReveal>
              <h3 class="item-t">Búsqueda con el teclado</h3>
              <p class="item-p">Salta a cualquier página o proyecto sin soltar el teclado. Prueba a presionar las teclas.</p>
              <div class="mt-5 flex items-center gap-2" aria-hidden="true">
                <span class="key wide" [class.down]="mod()">{{ isMac ? '⌘' : 'Ctrl' }}</span>
                <span class="key" [class.down]="k()">K</span>
              </div>
            </div>

            <div class="item reveal" appReveal style="--d: 60ms">
              <h3 id="tema-t" class="item-t">Tema claro u oscuro</h3>
              <p class="item-p">Elige uno o deja que siga al sistema.</p>
              <app-segmented class="mt-5 block max-w-xs" [options]="themes" [(value)]="settings.theme" label="Tema" />
            </div>

            <div class="item reveal" appReveal style="--d: 110ms">
              <h3 class="item-t">Color de acento</h3>
              <p class="item-p">Botones, enlaces y barras toman el color que elijas.</p>
              <div class="mt-5 flex flex-wrap gap-2" role="radiogroup" aria-label="Color de acento">
                @for (a of accents; track a.id) {
                  <button
                    type="button"
                    role="radio"
                    class="acc"
                    [style.background]="a.value"
                    [attr.aria-checked]="settings.accentId() === a.id"
                    [attr.aria-label]="a.name"
                    (click)="settings.accentId.set(a.id)"
                  ></button>
                }
              </div>
            </div>

            <div class="item reveal" appReveal style="--d: 150ms">
              <h3 class="item-t">Movimiento reducido</h3>
              <p class="item-p">Quita los desplazamientos y deja solo fundidos. También respeta el ajuste de tu sistema.</p>
              <div class="mt-5 flex items-center gap-3">
                <app-switch [checked]="reduced()" (checkedChange)="setReduced($event)" label="Movimiento reducido" />
                <span class="text-sm text-[var(--ink-soft)]">{{ reduced() ? 'Activado' : 'Desactivado' }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: `
    .section {
      padding-block: clamp(40px, 6vw, 80px);
    }
    /* Panel siempre oscuro: redefine los tokens para que los controles hijos se adapten */
    .panel {
      --canvas: #0e0f12;
      --surface: #15161a;
      --raised: #22232a;
      --ink: #eeece6;
      --ink-soft: #c9c7c1;
      --muted: #a2a2a8;
      --line: rgb(255 255 255 / 0.08);
      --line-strong: rgb(255 255 255 / 0.16);
      color-scheme: dark;
      padding: clamp(28px, 5vw, 72px);
      border-radius: 32px;
      color: var(--ink);
      background:
        radial-gradient(120% 80% at 100% 0%, color-mix(in oklab, var(--accent) 22%, transparent), transparent 60%),
        var(--surface);
      box-shadow: 0 0 0 1px var(--line);
      transition: background-color 300ms ease;
    }
    .grid-d {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(min(100%, 250px), 1fr));
      gap: 36px 40px;
      margin-top: clamp(36px, 5vw, 64px);
    }
    .item {
      padding-top: 20px;
      box-shadow: inset 0 1px 0 var(--line-strong);
    }
    .item-t {
      font-family: var(--font-display);
      font-size: 1.15rem;
      font-weight: 600;
      letter-spacing: -0.01em;
    }
    .item-p {
      margin-top: 6px;
      font-size: 0.93rem;
      line-height: 1.55;
      color: var(--ink-soft);
    }
    .key {
      display: inline-grid;
      place-items: center;
      min-width: 46px;
      height: 46px;
      padding: 0 12px;
      border-radius: 12px;
      font-weight: 650;
      background: var(--raised);
      box-shadow: inset 0 -3px 0 rgb(0 0 0 / 0.45), 0 0 0 1px var(--line-strong);
      transition: transform 90ms ease, box-shadow 90ms ease, background-color 120ms ease;
    }
    .key.wide {
      min-width: 64px;
    }
    .key.down {
      transform: translateY(2px);
      background: var(--accent);
      color: #fff;
      box-shadow: inset 0 -1px 0 rgb(0 0 0 / 0.35);
    }
    .acc {
      width: 34px;
      height: 34px;
      border-radius: 999px;
      cursor: pointer;
      box-shadow: inset 0 0 0 1px rgb(255 255 255 / 0.15);
      transition: transform 160ms var(--ease-out), box-shadow 200ms ease;
    }
    .acc:active {
      transform: scale(0.92);
    }
    .acc[aria-checked='true'] {
      box-shadow: 0 0 0 2px var(--surface), 0 0 0 4px var(--ink);
    }
  `,
  host: {
    '(document:keydown)': 'onKey($event, true)',
    '(document:keyup)': 'onKey($event, false)',
    '(window:blur)': 'mod.set(false); k.set(false)',
  },
})
export class Details {
  protected readonly settings = inject(SettingsService);
  protected readonly accents = ACCENTS;
  protected readonly isMac = typeof navigator !== 'undefined' && /Mac|iPhone|iPad/.test(navigator.platform);
  protected readonly themes: { value: ThemeMode; label: string }[] = [
    { value: 'light', label: 'Claro' },
    { value: 'dark', label: 'Oscuro' },
    { value: 'system', label: 'Sistema' },
  ];
  protected readonly reduced = computed(() => this.settings.motion() === 'reduced');
  protected readonly mod = signal(false);
  protected readonly k = signal(false);

  protected setReduced(on: boolean) {
    this.settings.motion.set(on ? 'reduced' : 'full');
  }

  /** Solo ilumina las teclas: el estado cambia al instante, sin animación de teclado. */
  protected onKey(e: KeyboardEvent, down: boolean) {
    if (e.key === 'Control' || e.key === 'Meta') this.mod.set(down);
    if (e.key.toLowerCase() === 'k') this.k.set(down);
  }
}
