import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { ArrowLeft } from 'lucide';
import { MEMBERS, PROJECTS } from '../../core/data';
import { Icon } from '../../shared/icon';
import { Logo } from '../../shared/logo';
import { LoopVideo } from '../../shared/loop-video';
import { ProjectCover } from '../../shared/project-cover';

/** Marco de /entrar y /registro. El panel visual se queda montado; solo cambia el formulario. */
@Component({
  selector: 'app-auth-layout',
  imports: [RouterOutlet, RouterLink, Icon, Logo, LoopVideo, ProjectCover],
  template: `
    <a
      href="#contenido"
      class="sr-only z-[100] rounded-lg bg-[var(--ink)] px-4 py-2 text-[var(--canvas)] focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >Saltar al formulario</a
    >
    <div class="auth">
      <div class="side">
        <header class="flex items-center justify-between gap-4">
          <app-logo />
          <a routerLink="/" class="back">
            <app-icon [icon]="ArrowLeft" [size]="16" /> Volver al sitio
          </a>
        </header>

        <!-- Franja de video solo en móvil -->
        <app-loop-video
          class="mobile-band"
          src="media/tinta-acceso.mp4"
          poster="media/tinta-acceso.webp"
          label="video de tinta"
        />

        <main id="contenido" tabindex="-1" class="form-area">
          <router-outlet />
        </main>

        <footer class="text-[0.8rem] text-[var(--muted)]">
          Google y GitHub todavía no están conectados: por ahora entra con tu correo.
        </footer>
      </div>

      <aside class="visual" aria-label="Vista previa de Diseño">
        <app-loop-video class="vid" src="media/tinta-acceso.mp4" poster="media/tinta-acceso.webp" label="video de tinta" />
        <div class="scrim" aria-hidden="true"></div>

        <article class="peek" aria-label="Ejemplo de proyecto">
          <app-project-cover class="block h-[104px]" [project]="peek" />
          <div class="px-3.5 py-3">
            <p class="font-display font-semibold tracking-tight">{{ peek.name }}</p>
            <p class="text-xs text-[var(--muted)]">{{ peek.client }} · {{ peek.category }}</p>
          </div>
        </article>

        <div class="say">
          <p class="say-t">Tu mesa de trabajo, como la dejaste.</p>
          <ul class="facts">
            <li>{{ projects }} proyectos de ejemplo</li>
            <li>{{ people }} personas en el equipo</li>
            <li>Tema claro y oscuro</li>
          </ul>
        </div>
      </aside>
    </div>
  `,
  styles: `
    .auth {
      display: grid;
      min-height: 100dvh;
    }
    @media (min-width: 1024px) {
      .auth {
        grid-template-columns: minmax(0, 1fr) minmax(0, 1.05fr);
      }
    }
    .side {
      display: flex;
      flex-direction: column;
      gap: 28px;
      padding: clamp(20px, 3.5vw, 40px) clamp(20px, 5vw, 64px);
    }
    .form-area {
      flex: 1;
      display: grid;
      align-content: center;
      width: 100%;
      max-width: 440px;
      margin-inline: auto;
      outline: none;
    }
    .back {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      height: 36px;
      padding: 0 12px;
      border-radius: 10px;
      font-size: 0.9rem;
      font-weight: 520;
      color: var(--ink-soft);
      transition: background-color 150ms ease, color 150ms ease;
    }
    .back app-icon {
      transition: transform 200ms var(--ease-out);
    }
    @media (hover: hover) and (pointer: fine) {
      .back:hover {
        color: var(--ink);
        background: var(--line);
      }
      .back:hover app-icon {
        transform: translateX(-3px);
      }
    }

    .mobile-band {
      height: 112px;
      border-radius: 20px;
      animation: band-in 900ms var(--ease-in-out) both;
    }
    @keyframes band-in {
      from {
        clip-path: inset(0 0 100% 0 round 20px);
      }
      to {
        clip-path: inset(0 0 0 0 round 20px);
      }
    }

    .visual {
      display: none;
    }
    @media (min-width: 1024px) {
      .mobile-band {
        display: none;
      }
      .visual {
        position: sticky;
        top: 0;
        display: block;
        height: calc(100dvh - 24px);
        margin: 12px 12px 12px 0;
        overflow: hidden;
        border-radius: 30px;
        isolation: isolate;
        animation: unveil 1100ms var(--ease-in-out) both;
      }
    }
    @keyframes unveil {
      from {
        clip-path: inset(0 0 0 100% round 30px);
      }
      to {
        clip-path: inset(0 0 0 0 round 30px);
      }
    }
    .vid {
      position: absolute;
      inset: 0;
    }
    .scrim {
      position: absolute;
      inset: 0;
      pointer-events: none;
      background: linear-gradient(180deg, rgb(12 6 3 / 0) 40%, rgb(12 6 3 / 0.78) 100%);
    }
    .peek {
      position: absolute;
      top: 40px;
      right: 40px;
      width: 236px;
      overflow: hidden;
      border-radius: 18px;
      background: var(--raised);
      box-shadow: var(--shadow-pop);
      transform: rotate(3deg);
      animation: peek-in 800ms var(--ease-out) 650ms both;
    }
    @keyframes peek-in {
      from {
        opacity: 0;
        transform: translateY(24px) rotate(6deg);
      }
    }
    .say {
      position: absolute;
      left: 44px;
      right: 80px;
      bottom: 44px;
      color: #fff;
      animation: rise 700ms var(--ease-out) 500ms both;
    }
    .say-t {
      font-family: var(--font-display);
      font-size: clamp(2rem, 3.2vw, 3rem);
      font-weight: 650;
      line-height: 1.02;
      letter-spacing: -0.035em;
      text-wrap: balance;
    }
    .facts {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      margin-top: 20px;
    }
    .facts li {
      padding: 6px 12px;
      border-radius: 99px;
      font-size: 0.82rem;
      font-weight: 550;
      background: rgb(0 0 0 / 0.38);
      backdrop-filter: blur(8px);
      box-shadow: inset 0 0 0 1px rgb(255 255 255 / 0.16);
    }

    @media (prefers-reduced-motion: reduce) {
      .visual,
      .mobile-band,
      .peek,
      .say {
        animation: fade 300ms ease both;
      }
    }
    :host-context([data-motion='reduced']) :is(.visual, .mobile-band, .peek, .say) {
      animation: fade 300ms ease both;
    }
  `,
})
export class AuthLayout {
  protected readonly ArrowLeft = ArrowLeft;
  protected readonly peek = PROJECTS.find((p) => p.id === 'revista-oriente') ?? PROJECTS[0];
  protected readonly projects = PROJECTS.length;
  protected readonly people = MEMBERS.length;
}
