import { NgOptimizedImage } from '@angular/common';
import { Component } from '@angular/core';
import { readableOn } from '../../core/color';
import { MEMBERS } from '../../core/data';
import { Reveal } from '../../shared/reveal';

@Component({
  selector: 'app-team',
  imports: [NgOptimizedImage, Reveal],
  template: `
    <section id="equipo" tabindex="-1" class="section" aria-labelledby="equipo-t">
      <div class="wrap">
        <div class="head">
          <h2 id="equipo-t" class="h-section reveal" appReveal>Quién hace qué, a la vista</h2>
          <p class="lede reveal" appReveal style="--d: 90ms">
            Cada proyecto muestra a las personas que lo llevan. El equipo de la demo tiene seis: dirección de arte,
            interfaz, tipografía, ilustración, motion y desarrollo.
          </p>
        </div>

        <figure class="photo reveal-clip" appReveal>
          <img
            ngSrc="media/equipo.webp"
            fill
            alt="Equipo creativo reunido alrededor de una mesa con portátiles y bocetos, frente a una pared pintada con formas de colores."
          />
          <figcaption>Foto: Vitaly Gariev · Unsplash</figcaption>
        </figure>

        <ul class="members">
          @for (m of members; track m.id; let i = $index) {
            <li class="reveal flex items-center gap-3" appReveal [style.--d]="i * 50 + 'ms'">
              <span class="avatar" [style.background]="m.color" [style.color]="readableOn(m.color)" aria-hidden="true">{{ initials(m.name) }}</span>
              <span class="min-w-0">
                <span class="block truncate font-semibold">{{ m.name }}</span>
                <span class="block truncate text-sm text-[var(--muted)]">{{ m.role }}</span>
              </span>
            </li>
          }
        </ul>
      </div>
    </section>
  `,
  styles: `
    .section {
      padding-block: clamp(56px, 8vw, 120px);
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
    .photo {
      position: relative;
      margin-top: clamp(32px, 5vw, 56px);
      overflow: hidden;
      border-radius: 28px;
      aspect-ratio: 16 / 8;
    }
    @media (max-width: 767px) {
      .photo {
        aspect-ratio: 4 / 3.4;
      }
    }
    .photo img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
    /* La foto se acerca mientras cruza la pantalla */
    @supports (animation-timeline: view()) {
      @media (prefers-reduced-motion: no-preference) {
        .photo img {
          animation: settle linear both;
          animation-timeline: view();
          animation-range: entry 0% exit 20%;
        }
      }
    }
    @keyframes settle {
      from {
        transform: scale(1.18);
      }
      to {
        transform: scale(1);
      }
    }
    :host-context([data-motion='reduced']) .photo img {
      animation: none;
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
    .members {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(min(100%, 230px), 1fr));
      gap: 22px 28px;
      margin-top: clamp(32px, 4vw, 48px);
    }
    .avatar {
      display: grid;
      place-items: center;
      width: 44px;
      height: 44px;
      flex-shrink: 0;
      border-radius: 999px;
      font-size: 0.9rem;
      font-weight: 650;
      color: #fff;
    }
  `,
})
export class Team {
  protected readonly members = MEMBERS;
  protected readonly readableOn = readableOn;
  protected initials(n: string) {
    return n
      .split(' ')
      .map((p) => p[0])
      .slice(0, 2)
      .join('');
  }
}
