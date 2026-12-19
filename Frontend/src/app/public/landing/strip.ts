import { NgOptimizedImage } from '@angular/common';
import { Component } from '@angular/core';
import { Reveal } from '../../shared/reveal';

interface Shot {
  src: string;
  w: number;
  h: number;
  alt: string;
  caption: string;
  credit: string;
}

/** Tira de fotos que se desliza de lado mientras bajas. */
@Component({
  selector: 'app-strip',
  imports: [NgOptimizedImage, Reveal],
  template: `
    <section class="section" aria-labelledby="estudios-t">
      <div class="wrap">
        <h2 id="estudios-t" class="h-section reveal max-w-3xl" appReveal>Para estudios que entregan con fecha</h2>
        <p class="lede reveal mt-5 max-w-2xl" appReveal style="--d: 90ms">
          De la marca de un café a un catálogo de cerámica. Si tu estudio trabaja por proyectos y entregas, aquí cabe.
        </p>
      </div>

      <div class="viewport" tabindex="0" aria-label="Galería de fotos de estudios creativos">
        <ul class="track">
          @for (s of shots; track s.src) {
            <li class="item" [style.aspect-ratio]="s.w + ' / ' + s.h">
              <img [ngSrc]="s.src" fill [alt]="s.alt" />
              <div class="cap">
                <span class="font-semibold">{{ s.caption }}</span>
                <span class="opacity-80">Foto: {{ s.credit }} · Unsplash</span>
              </div>
            </li>
          }
        </ul>
      </div>
    </section>
  `,
  styles: `
    .section {
      padding-block: clamp(56px, 8vw, 120px);
      overflow-x: clip;
    }
    .viewport {
      container-type: inline-size;
      margin-top: clamp(32px, 5vw, 56px);
      padding-inline: clamp(20px, 4vw, 48px);
      overflow-x: auto;
      scroll-snap-type: x mandatory;
      scrollbar-width: none;
      outline-offset: -2px;
    }
    .track {
      display: flex;
      gap: clamp(12px, 1.6vw, 20px);
      width: max-content;
    }
    .item {
      position: relative;
      height: clamp(300px, 40vw, 520px);
      overflow: hidden;
      border-radius: 22px;
      scroll-snap-align: start;
    }
    .item img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
    .cap {
      position: absolute;
      left: 12px;
      right: 12px;
      bottom: 12px;
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      gap: 2px 12px;
      padding: 9px 12px;
      border-radius: 12px;
      font-size: 0.8rem;
      color: #fff;
      background: rgb(15 12 10 / 0.52);
      backdrop-filter: blur(8px);
    }

    /* Con soporte: la tira avanza con el scroll de la página en lugar de un carrusel */
    @supports (animation-timeline: view()) {
      @media (prefers-reduced-motion: no-preference) {
        .viewport {
          overflow-x: clip;
          scroll-snap-type: none;
        }
        .track {
          animation: slide linear both;
          animation-timeline: view();
          animation-range: cover 5% cover 95%;
        }
      }
    }
    @keyframes slide {
      from {
        transform: translateX(0);
      }
      to {
        transform: translateX(calc(-100% + 100cqi - 2 * clamp(20px, 4vw, 48px)));
      }
    }
    :host-context([data-motion='reduced']) .viewport {
      overflow-x: auto;
      scroll-snap-type: x mandatory;
    }
    :host-context([data-motion='reduced']) .track {
      animation: none;
    }
  `,
})
export class Strip {
  protected readonly shots: Shot[] = [
    {
      src: 'media/afiches.webp',
      w: 800,
      h: 1000,
      alt: 'Afiches tipográficos en tonos rojos y rosados colgados en una pared.',
      caption: 'Identidad y afiches',
      credit: 'avansear',
    },
    {
      src: 'media/ceramica.webp',
      w: 1500,
      h: 1000,
      alt: 'Estantería metálica con piezas de cerámica hechas a mano en colores pastel.',
      caption: 'Objetos y piezas',
      credit: 'Anna Khromova',
    },
    {
      src: 'media/taller.webp',
      w: 800,
      h: 1000,
      alt: 'Dos personas revisan bocetos en la pared de un taller de moda con prendas en maniquíes.',
      caption: 'Moda y producción',
      credit: 'Vitaly Gariev',
    },
    {
      src: 'media/cafe.webp',
      w: 1500,
      h: 1000,
      alt: 'Granos de café tostado dentro de una bolsa con estampado de flores.',
      caption: 'Marcas de origen',
      credit: 'Blake Wisz',
    },
  ];
}
