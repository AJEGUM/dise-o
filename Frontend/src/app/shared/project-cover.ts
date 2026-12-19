import { Component, computed, input } from '@angular/core';
import { Project } from '../core/data';

/** Portada generativa en SVG a partir de los colores del proyecto. */
@Component({
  selector: 'app-project-cover',
  template: `
    <svg viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice" class="block h-full w-full" role="img" [attr.aria-label]="'Portada de ' + project().name">
      <rect width="320" height="200" [attr.fill]="c()[0]" />
      @switch (project().cover) {
        @case ('sun') {
          <circle cx="210" cy="118" r="70" [attr.fill]="c()[1]" />
          <rect x="0" y="140" width="320" height="60" [attr.fill]="c()[0]" opacity="0.85" />
          @for (i of lines; track i) {
            <rect x="0" [attr.y]="146 + i * 10" width="320" height="3" [attr.fill]="c()[2]" [attr.opacity]="0.15 + i * 0.12" />
          }
        }
        @case ('wave') {
          @for (i of lines; track i) {
            <path [attr.d]="wave(i)" fill="none" [attr.stroke]="i % 2 ? c()[2] : c()[1]" stroke-width="6" stroke-linecap="round" [attr.opacity]="1 - i * 0.12" />
          }
        }
        @case ('type') {
          <text x="18" y="168" [attr.fill]="c()[2]" font-family="Bricolage Grotesque Variable, sans-serif" font-size="168" font-weight="800" letter-spacing="-8">{{ initial() }}</text>
          <rect x="196" y="28" width="104" height="10" [attr.fill]="c()[1]" />
          <rect x="196" y="48" width="70" height="6" [attr.fill]="c()[2]" opacity="0.5" />
          <rect x="196" y="62" width="88" height="6" [attr.fill]="c()[2]" opacity="0.5" />
        }
        @case ('arc') {
          <path d="M40 200 A120 120 0 0 1 280 200 Z" [attr.fill]="c()[1]" />
          <path d="M90 200 A70 70 0 0 1 230 200 Z" [attr.fill]="c()[2]" />
          <path d="M130 200 A30 30 0 0 1 190 200 Z" [attr.fill]="c()[0]" />
        }
        @case ('grid') {
          @for (r of grid; track r) {
            @for (k of grid; track k) {
              <rect [attr.x]="40 + k * 50" [attr.y]="14 + r * 46" width="36" height="36" rx="8"
                [attr.fill]="(r + k) % 3 === 0 ? c()[1] : c()[2]" [attr.opacity]="(r + k) % 3 === 0 ? 1 : 0.14" />
            }
          }
        }
        @case ('stack') {
          @for (i of lines.slice(0, 4); track i) {
            <rect [attr.x]="60 + i * 22" [attr.y]="30 + i * 22" width="150" height="110" rx="14"
              [attr.fill]="i % 2 ? c()[2] : c()[1]" [attr.opacity]="0.4 + i * 0.2" />
          }
        }
      }
    </svg>
  `,
  host: { class: 'block overflow-hidden' },
})
export class ProjectCover {
  readonly project = input.required<Project>();
  protected readonly c = computed(() => this.project().colors);
  protected readonly initial = computed(() => this.project().name[0]);
  protected readonly lines = [0, 1, 2, 3, 4, 5];
  protected readonly grid = [0, 1, 2, 3];

  protected wave(i: number) {
    const y = 50 + i * 22;
    return `M-10 ${y} C 60 ${y - 30}, 120 ${y + 30}, 170 ${y} S 280 ${y - 30}, 340 ${y}`;
  }
}
