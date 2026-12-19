import { NgOptimizedImage } from '@angular/common';
import { Component } from '@angular/core';
import { Reveal } from '../../shared/reveal';

/** La app real, con datos de ejemplo, y qué hay en cada página. */
@Component({
  selector: 'app-inside',
  imports: [NgOptimizedImage, Reveal],
  template: `
    <section id="producto" tabindex="-1" class="section" aria-labelledby="producto-t">
      <div class="wrap">
        <div class="head">
          <h2 id="producto-t" class="h-section reveal" appReveal>La mañana empieza en Inicio</h2>
          <p class="lede reveal max-w-xl" appReveal style="--d: 90ms">
            Horas del equipo, entregas de los próximos 30 días y proyectos en curso, en la misma pantalla. Lo que ves
            es la app real con datos de ejemplo.
          </p>
        </div>

        <div class="stage">
          <figure class="frame">
            <div class="chrome" aria-hidden="true"><span></span><span></span><span></span></div>
            <img
              class="shot shot-light"
              ngSrc="media/app-claro.webp"
              width="1440"
              height="900"
              alt="Pantalla de Inicio en tema claro: saludo, cifras del estudio, gráfica de horas del equipo y próximas entregas."
            />
            <img
              class="shot shot-dark"
              ngSrc="media/app-oscuro.webp"
              width="1440"
              height="900"
              alt="Pantalla de Inicio en tema oscuro: saludo, cifras del estudio, gráfica de horas del equipo y próximas entregas."
            />
          </figure>
        </div>

        <dl class="pages">
          @for (p of pages; track p.name; let i = $index) {
            <div class="reveal" appReveal [style.--d]="i * 70 + 'ms'">
              <dt class="font-display text-lg font-semibold tracking-tight">{{ p.name }}</dt>
              <dd class="mt-1.5 text-[0.95rem] leading-relaxed text-[var(--ink-soft)]">{{ p.text }}</dd>
            </div>
          }
        </dl>
      </div>
    </section>
  `,
  styles: `
    .section {
      padding-block: clamp(72px, 10vw, 140px) clamp(56px, 7vw, 96px);
      scroll-margin-top: 56px;
      outline: none;
    }
    .head {
      display: grid;
      gap: 18px 48px;
      align-items: end;
    }
    @media (min-width: 1024px) {
      .head {
        grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
      }
    }
    .stage {
      margin-top: clamp(36px, 5vw, 64px);
      perspective: 1600px;
    }
    .frame {
      overflow: hidden;
      border-radius: 22px;
      background: var(--raised);
      box-shadow: 0 0 0 1px var(--line), 0 40px 80px -40px rgb(23 24 28 / 0.45);
      transform-origin: 50% 0;
    }
    .chrome {
      display: flex;
      gap: 7px;
      padding: 13px 16px;
      box-shadow: inset 0 -1px 0 var(--line);
    }
    .chrome span {
      width: 11px;
      height: 11px;
      border-radius: 99px;
      background: var(--line-strong);
    }
    .shot {
      display: block;
      width: 100%;
      height: auto;
    }
    .shot-dark {
      display: none;
    }
    :host-context([data-theme='dark']) .shot-light {
      display: none;
    }
    :host-context([data-theme='dark']) .shot-dark {
      display: block;
    }

    /* La captura se endereza mientras entra en pantalla (ligada al scroll, sin JS) */
    @supports (animation-timeline: view()) {
      @media (prefers-reduced-motion: no-preference) {
        .frame {
          animation: straighten linear both;
          animation-timeline: view();
          animation-range: entry 0% cover 42%;
        }
      }
    }
    @keyframes straighten {
      from {
        transform: rotateX(22deg) scale(0.9);
        opacity: 0.5;
      }
      to {
        transform: none;
        opacity: 1;
      }
    }
    :host-context([data-motion='reduced']) .frame {
      animation: none;
    }

    .pages {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
      gap: 28px 32px;
      margin-top: clamp(40px, 5vw, 64px);
    }
    .pages > div {
      padding-top: 18px;
      box-shadow: inset 0 1px 0 var(--line-strong);
    }
  `,
})
export class Inside {
  protected readonly pages = [
    { name: 'Inicio', text: 'Cifras del estudio, horas por semana o mes y las entregas que vienen.' },
    { name: 'Proyectos', text: 'Búsqueda, filtros por categoría y estado, y vista en cuadrícula o lista.' },
    { name: 'Paletas', text: 'Armonías de color, tonos bloqueados y revisión de contraste WCAG.' },
    { name: 'Ajustes', text: 'Tema claro u oscuro, color de acento, densidad y movimiento reducido.' },
  ];
}
