import { Component, computed, input, model } from '@angular/core';

export interface SegmentOption<T extends string = string> {
  value: T;
  label: string;
}

/** Control segmentado con indicador que se desliza (transform, interrumpible). */
@Component({
  selector: 'app-segmented',
  template: `
    <div class="seg" role="radiogroup" [attr.aria-label]="label()" [style.--n]="options().length">
      <span class="ind" [style.transform]="'translateX(' + index() * 100 + '%)'" aria-hidden="true"></span>
      @for (o of options(); track o.value) {
        <button
          type="button"
          role="radio"
          [attr.aria-checked]="value() === o.value"
          (click)="value.set(o.value)"
        >
          {{ o.label }}
        </button>
      }
    </div>
  `,
  styles: `
    .seg {
      position: relative;
      display: grid;
      grid-template-columns: repeat(var(--n), minmax(0, 1fr));
      padding: 3px;
      border-radius: 11px;
      background: var(--canvas);
      box-shadow: inset 0 0 0 1px var(--line);
    }
    .ind {
      position: absolute;
      top: 3px;
      bottom: 3px;
      left: 3px;
      width: calc((100% - 6px) / var(--n));
      border-radius: 8px;
      background: var(--raised);
      box-shadow: var(--shadow-card);
      transition: transform 260ms var(--ease-in-out);
    }
    :host-context([data-theme='dark']) .ind {
      background: var(--line-strong);
    }
    button {
      position: relative;
      z-index: 1;
      height: 30px;
      padding: 0 12px;
      border-radius: 8px;
      font-size: 0.82rem;
      font-weight: 560;
      color: var(--muted);
      white-space: nowrap;
      cursor: pointer;
      transition: color 150ms ease;
    }
    button[aria-checked='true'] {
      color: var(--ink);
    }
  `,
})
export class Segmented<T extends string = string> {
  readonly options = input.required<SegmentOption<T>[]>();
  readonly value = model.required<T>();
  readonly label = input('');
  protected readonly index = computed(() =>
    Math.max(
      this.options().findIndex((o) => o.value === this.value()),
      0,
    ),
  );
}
