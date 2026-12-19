import { NgOptimizedImage } from '@angular/common';
import { Component, computed, signal } from '@angular/core';
import { Check } from 'lucide';
import { PROJECTS } from '../../core/data';
import { Avatars } from '../../shared/avatars';
import { Icon } from '../../shared/icon';
import { Reveal } from '../../shared/reveal';

/** El avance de un proyecto sale de sus tareas, igual que en el panel de la app. */
@Component({
  selector: 'app-tasks-demo',
  imports: [NgOptimizedImage, Icon, Avatars, Reveal],
  template: `
    <section class="section" aria-labelledby="tareas-t">
      <div class="wrap layout">
        <div class="content">
          <h2 id="tareas-t" class="h-section reveal" appReveal>El avance sale de las tareas</h2>
          <p class="lede reveal mt-5" appReveal style="--d: 90ms">
            Marca una tarea y el porcentaje del proyecto se actualiza. Cuando todas están listas, el proyecto pasa a
            entregado. Nadie tiene que adivinar en qué va.
          </p>

          <article class="panel reveal" appReveal style="--d: 170ms" aria-labelledby="vv-name">
            <div class="flex items-start justify-between gap-4">
              <div class="min-w-0">
                <h3 id="vv-name" class="font-display text-xl font-semibold tracking-tight">{{ project.name }}</h3>
                <p class="text-sm text-[var(--muted)]">{{ project.client }} · {{ project.category }}</p>
              </div>
              <span class="status" [class.done]="progress() === 100">{{ progress() === 100 ? 'Entregado' : 'En curso' }}</span>
            </div>

            <div class="mt-5 flex items-end justify-between">
              <p class="font-display text-4xl font-semibold leading-none tabular-nums">
                {{ progress() }}<span class="text-lg text-[var(--muted)]">%</span>
              </p>
              <app-avatars [ids]="project.team" [size]="26" />
            </div>
            <div class="track mt-3" role="progressbar" aria-label="Avance del proyecto" [attr.aria-valuenow]="progress()" aria-valuemin="0" aria-valuemax="100">
              <span [style.transform]="'scaleX(' + progress() / 100 + ')'" [style.background]="project.colors[1]"></span>
            </div>

            <ul class="mt-5 flex flex-col gap-1">
              @for (t of tasks(); track t.label; let i = $index) {
                <li>
                  <button type="button" class="task" [class.on]="t.done" [attr.aria-pressed]="t.done" (click)="toggle(i)">
                    <span class="box" aria-hidden="true"><app-icon [icon]="Check" [size]="13" [stroke]="3" /></span>
                    <span class="label">{{ t.label }}</span>
                  </button>
                </li>
              }
            </ul>
          </article>
        </div>

        <figure class="photo reveal-clip" appReveal style="--d: 120ms">
          <img
            ngSrc="media/vasijas.webp"
            fill
            alt="Estantería de madera con macetas de barro apiladas, iluminada por el sol de la tarde."
          />
          <figcaption>Foto: Dennis Zhang · Unsplash</figcaption>
        </figure>
      </div>
    </section>
  `,
  styles: `
    .section {
      padding-block: clamp(56px, 8vw, 120px);
    }
    .layout {
      display: grid;
      gap: clamp(32px, 5vw, 72px);
      align-items: center;
    }
    @media (min-width: 1024px) {
      .layout {
        grid-template-columns: minmax(0, 6fr) minmax(0, 5fr);
      }
    }
    .panel {
      margin-top: 32px;
      max-width: 520px;
      padding: 22px;
      border-radius: 22px;
      background: var(--raised);
      box-shadow: var(--shadow-card), 0 0 0 1px var(--line);
    }
    .status {
      flex-shrink: 0;
      padding: 3px 10px;
      border-radius: 99px;
      font-size: 0.78rem;
      font-weight: 600;
      color: var(--ink-soft);
      background: var(--line);
      transition: background-color 200ms ease, color 200ms ease;
    }
    .status.done {
      color: #1d5a3f;
      background: #dcefe4;
    }
    .track {
      height: 8px;
      border-radius: 99px;
      overflow: hidden;
      background: var(--line-strong);
    }
    .track span {
      display: block;
      height: 100%;
      border-radius: inherit;
      transform-origin: left;
      transition: transform 520ms var(--ease-in-out);
    }
    .task {
      display: flex;
      align-items: center;
      gap: 12px;
      width: 100%;
      min-height: 44px;
      padding: 0 10px;
      border-radius: 12px;
      text-align: left;
      cursor: pointer;
      transition: background-color 150ms ease, transform 160ms var(--ease-out);
    }
    .task:active {
      transform: scale(0.985);
    }
    @media (hover: hover) and (pointer: fine) {
      .task:hover {
        background: var(--line);
      }
    }
    .box {
      display: grid;
      place-items: center;
      width: 22px;
      height: 22px;
      flex-shrink: 0;
      border-radius: 7px;
      color: #fff;
      box-shadow: inset 0 0 0 1.5px var(--line-strong);
      transition: background-color 180ms ease, box-shadow 180ms ease;
    }
    .box app-icon {
      opacity: 0;
      transform: scale(0.6);
      transition: opacity 150ms ease, transform 220ms var(--ease-out);
    }
    .on .box {
      background: var(--accent);
      box-shadow: none;
    }
    .on .box app-icon {
      opacity: 1;
      transform: none;
    }
    .label {
      transition: color 200ms ease;
    }
    .on .label {
      color: var(--muted);
      text-decoration: line-through;
      text-decoration-color: var(--line-strong);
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
  `,
})
export class TasksDemo {
  protected readonly Check = Check;
  protected readonly project = PROJECTS.find((p) => p.id === 'verde-vivo') ?? PROJECTS[0];
  protected readonly tasks = signal(this.project.tasks);
  protected readonly progress = computed(() => {
    const t = this.tasks();
    return Math.round((t.filter((x) => x.done).length / t.length) * 100);
  });

  protected toggle(i: number) {
    this.tasks.update((list) => list.map((t, k) => (k === i ? { ...t, done: !t.done } : t)));
  }
}
