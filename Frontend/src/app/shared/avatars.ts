import { Component, computed, input } from '@angular/core';
import { readableOn } from '../core/color';
import { memberById } from '../core/data';

@Component({
  selector: 'app-avatars',
  template: `
    <div class="flex -space-x-1.5">
      @for (m of members(); track m.id) {
        <span
          class="grid place-items-center rounded-full font-semibold ring-2 ring-[var(--raised)]"
          [style.color]="readableOn(m.color)"
          [style.background]="m.color"
          [style.width.px]="size()"
          [style.height.px]="size()"
          [style.font-size.px]="size() * 0.38"
          [attr.title]="m.name"
          >{{ initials(m.name) }}</span
        >
      }
    </div>
  `,
})
export class Avatars {
  readonly ids = input.required<string[]>();
  readonly size = input(28);
  protected readonly members = computed(() => this.ids().map(memberById));
  protected readonly readableOn = readableOn;
  protected initials(n: string) {
    return n
      .split(' ')
      .map((p) => p[0])
      .slice(0, 2)
      .join('');
  }
}
