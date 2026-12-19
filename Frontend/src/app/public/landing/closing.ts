import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LoopVideo } from '../../shared/loop-video';
import { Reveal } from '../../shared/reveal';

@Component({
  selector: 'app-closing',
  imports: [RouterLink, LoopVideo, Reveal],
  template: `
    <section class="section" aria-labelledby="cierre-t">
      <div class="wrap">
        <div class="box reveal-clip" appReveal style="--r: 32px">
          <app-loop-video
            class="bg"
            src="media/marmol.mp4"
            poster="media/marmol.webp"
            label="video de pintura marmolada"
            tone="light"
          />
          <div class="veil" aria-hidden="true"></div>
          <div class="content">
            <h2 id="cierre-t" class="title">Tu próxima entrega empieza aquí</h2>
            <p class="mt-5 max-w-md text-[1.08rem] leading-relaxed text-[var(--ink-soft)]">
              Crea una cuenta con tu correo y entra a tu espacio de trabajo.
            </p>
            <div class="mt-8 flex flex-wrap gap-2.5">
              <a routerLink="/registro" class="btn btn-primary btn-lg">Crear cuenta</a>
              <a routerLink="/entrar" class="btn btn-ghost btn-lg">Ya tengo cuenta</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: `
    .section {
      padding-block: clamp(40px, 6vw, 80px) clamp(56px, 8vw, 112px);
    }
    /* Fondo claro fijo (el video lo es): los tokens de texto se fijan para ambos temas */
    .box {
      --ink: #17181c;
      --ink-soft: #3a3c42;
      --line: rgb(23 24 28 / 0.08);
      --line-strong: rgb(23 24 28 / 0.2);
      position: relative;
      overflow: hidden;
      min-height: clamp(460px, 56vw, 640px);
      border-radius: 32px;
      color: var(--ink);
      display: flex;
      align-items: center;
    }
    .bg {
      position: absolute;
      inset: 0;
    }
    .veil {
      position: absolute;
      inset: 0;
      pointer-events: none;
      background: linear-gradient(90deg, rgb(244 241 234 / 0.94) 0%, rgb(244 241 234 / 0.8) 38%, rgb(244 241 234 / 0) 72%);
    }
    .content {
      position: relative;
      z-index: 1;
      padding: clamp(28px, 6vw, 80px);
      max-width: 640px;
    }
    .title {
      font-family: var(--font-display);
      font-size: clamp(2.3rem, 5.4vw, 4.6rem);
      font-weight: 700;
      line-height: 0.98;
      letter-spacing: -0.04em;
      text-wrap: balance;
    }
    @media (max-width: 767px) {
      .box {
        align-items: flex-start;
      }
      .veil {
        background: linear-gradient(180deg, rgb(244 241 234 / 0.95) 0%, rgb(244 241 234 / 0.86) 55%, rgb(244 241 234 / 0.2) 100%);
      }
    }
  `,
})
export class Closing {}
