import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';

/** Marca de Diseño (símbolo + nombre) que lleva a la página principal. */
@Component({
  selector: 'app-logo',
  imports: [RouterLink],
  template: `
    <a [routerLink]="href()" class="logo" [attr.aria-label]="'Diseño, ' + destination()">
      <svg viewBox="0 0 32 32" class="mark" aria-hidden="true">
        <rect width="32" height="32" rx="10" fill="var(--ink)" />
        <path d="M9 23V9h6a7 7 0 0 1 0 14Z" fill="var(--accent)" />
        <circle cx="22.5" cy="10.5" r="2.5" fill="var(--canvas)" />
      </svg>
      <span class="font-display text-[1.2rem] font-bold tracking-tight">Diseño</span>
    </a>
  `,
  styles: `
    .logo {
      display: inline-flex;
      align-items: center;
      gap: 10px;
      border-radius: 10px;
    }
    .mark {
      width: 32px;
      height: 32px;
      flex-shrink: 0;
      transition: transform 300ms var(--ease-out);
    }
    @media (hover: hover) and (pointer: fine) {
      .logo:hover .mark {
        transform: rotate(-8deg);
      }
    }
  `,
})
export class Logo {
  readonly href = input('/');
  readonly destination = input('ir a la página principal');
}
